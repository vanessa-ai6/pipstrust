"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { LOGO_SRC, PRELOADER_SEEN_KEY } from "@/config/preloader";
import "./preloader.css";

/**
 * PipsTrust — premium preloader.
 *
 * - Purely presentational. Knows nothing about auth, balances or transactions.
 * - Readiness is REAL: React hydrated, web fonts, logo decoded, window load.
 * - Never loops forever: after `maxWaitMs` it offers "Try again" / "Continue anyway".
 * - Mounted in the root layout, so it plays once per full page load, never on
 *   client-side route changes. With `oncePerSession` it also skips on reloads
 *   within the same browser session.
 */

type Status = "loading" | "error" | "done";

interface PreloaderProps {
  /** Show the recovery UI if readiness takes longer than this (ms). */
  maxWaitMs?: number;
  /** Skip on later page loads in the same browser session. */
  oncePerSession?: boolean;
}

const session = {
  get(key: string): string | null {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null; // storage blocked (private mode, strict settings)
    }
  },
  set(key: string, value: string) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      /* storage blocked — preloader simply plays again next load */
    }
  },
};

export default function Preloader({
  maxWaitMs = 8000,
  oncePerSession = true,
}: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const retryRef = useRef<HTMLButtonElement>(null);
  const continueRef = useRef<() => void>(() => undefined);

  const [status, setStatus] = useState<Status>("loading");
  const [logoFailed, setLogoFailed] = useState(false);
  const [announcement, setAnnouncement] = useState("Loading PipsTrust");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const html = document.documentElement;
    const app = document.getElementById("app-root");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lock = () => app?.setAttribute("inert", "");
    const unlock = () => app?.removeAttribute("inert");

    const finish = () => {
      html.dataset.preloader = "done";
      unlock();
      if (oncePerSession) session.set(PRELOADER_SEEN_KEY, "1");
      setStatus("done");
    };

    // Returning visitor in the same session: the head script already hid the overlay.
    if (oncePerSession && session.get(PRELOADER_SEEN_KEY)) {
      finish();
      return;
    }

    root.dataset.hydrated = "true"; // cancels the CSS-only failsafe
    html.dataset.preloader = "active";
    lock(); // keep keyboard / screen-reader focus off the page behind the overlay

    let disposed = false;
    let introDone = false;
    let ready = false;
    let exiting = false;
    let timer: number | undefined;
    let exitTl: gsap.core.Timeline | undefined;
    const abort = new AbortController();
    const progress = { value: 0.08 };
    const paintBar = () => {
      if (barRef.current) gsap.set(barRef.current, { scaleX: progress.value });
    };

    /** Leave only when BOTH the brand intro has played and the app is ready. */
    const tryExit = () => {
      if (disposed || exiting || !ready || !introDone) return;
      exiting = true;
      window.clearTimeout(timer);
      setStatus("loading"); // hides the error panel if we recovered late
      setAnnouncement("PipsTrust is ready");
      exitTl = gsap
        .timeline({ onComplete: finish })
        .to(root.querySelector(".pt-pre__content"), {
          autoAlpha: 0,
          y: reduced ? 0 : -8,
          duration: reduced ? 0.12 : 0.45,
          ease: "power2.in",
        })
        .to(
          root,
          { autoAlpha: 0, duration: reduced ? 0.15 : 0.55, ease: "power1.inOut" },
          reduced ? ">" : "-=0.15",
        );
    };

    // ---- Intro animation (GSAP context => one call cleans up every tween) ----
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      paintBar();
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          introDone = true;
          tryExit();
        },
      });

      if (reduced) {
        // No movement: a short, plain fade.
        tl.to(
          q(".pt-pre__glow, .pt-pre__logo, .pt-pre__name, .pt-pre__tagline, .pt-pre__bar"),
          { autoAlpha: 1, duration: 0.25, ease: "none" },
        );
      } else {
        tl.to(q(".pt-pre__glow"), { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, 0)
          .fromTo(
            q(".pt-pre__logo"),
            { autoAlpha: 0, scale: 0.92 },
            { autoAlpha: 1, scale: 1, duration: 0.85 },
            0.15,
          )
          // Light sweep, clipped to the logo's own alpha by a CSS mask.
          .fromTo(
            q(".pt-pre__sweep i"),
            { xPercent: -160, skewX: -18 },
            { xPercent: 420, skewX: -18, duration: 1.15, ease: "power2.inOut" },
            0.85,
          )
          .fromTo(q(".pt-pre__name"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.1)
          .to(q(".pt-pre__tagline"), { autoAlpha: 1, duration: 0.5, ease: "power1.out" }, 1.35)
          .to(q(".pt-pre__bar"), { autoAlpha: 1, duration: 0.4, ease: "power1.out" }, 1.45);
      }
    }, root);

    // ---- Real readiness signals ----
    const TOTAL = 4;
    let settled = 0;
    const settle = () => {
      if (disposed) return;
      settled += 1;
      gsap.to(progress, {
        value: Math.max(0.08, settled / TOTAL),
        duration: reduced ? 0 : 0.35,
        ease: "power1.out",
        overwrite: true,
        onUpdate: paintBar,
      });
      if (settled === TOTAL) {
        ready = true;
        tryExit();
      }
    };
    const track = (p: Promise<unknown>) => void p.then(settle, settle);

    track(Promise.resolve()); // 1. React has hydrated (we are inside an effect)
    track(document.fonts?.ready ?? Promise.resolve()); // 2. web fonts

    track(
      new Promise<void>((resolve) => {
        // 3. logo decoded — or flagged as failed so the fallback mark shows
        const img = logoRef.current;
        if (!img) return resolve();
        const onLoad = () =>
          void (img.decode ? img.decode() : Promise.resolve())
            .catch(() => undefined)
            .then(() => resolve());
        const onError = () => {
          setLogoFailed(true);
          resolve();
        };
        if (img.complete) {
          // The browser may have finished (or failed) before hydration.
          return img.naturalWidth > 0 ? onLoad() : onError();
        }
        img.addEventListener("load", onLoad, { once: true, signal: abort.signal });
        img.addEventListener("error", onError, { once: true, signal: abort.signal });
      }),
    );

    track(
      // 4. window load (stylesheets, images, deferred scripts)
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) =>
            window.addEventListener("load", () => resolve(), { once: true, signal: abort.signal }),
          ),
    );

    // ---- Failure path: never spin forever ----
    timer = window.setTimeout(() => {
      if (disposed || exiting) return;
      setStatus("error");
    }, maxWaitMs);

    continueRef.current = () => {
      ready = true;
      introDone = true;
      tryExit();
    };

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      abort.abort();
      gsap.killTweensOf(progress);
      exitTl?.kill();
      ctx.revert();
      unlock();
    };
  }, [maxWaitMs, oncePerSession]);

  // Move focus into the recovery UI so keyboard users can act on it.
  useEffect(() => {
    if (status === "error") retryRef.current?.focus();
  }, [status]);

  if (status === "done") return null;

  return (
    <div
      ref={rootRef}
      className="pt-preloader"
      data-status={status}
      style={{ "--pt-logo-url": `url("${LOGO_SRC}")` } as CSSProperties}
    >
      <div className="pt-pre__glow" aria-hidden="true" />

      <div className="pt-pre__content">
        <div className="pt-pre__brand" aria-hidden="true">
          <div className="pt-pre__mark">
            {logoFailed ? (
              <div className="pt-pre__logo pt-pre__fallback">PT</div>
            ) : (
              <>
                {/* Plain <img>: we need its load/decode state and a fixed intrinsic size (no layout shift). */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={logoRef}
                  className="pt-pre__logo"
                  src={LOGO_SRC}
                  alt=""
                  width={1284}
                  height={1092}
                  decoding="async"
                  fetchPriority="high"
                />
                <div className="pt-pre__sweep">
                  <i />
                </div>
              </>
            )}
          </div>

          <p className="pt-pre__name">
            <span className="pt-pre__cap">Pips</span>{" "}
            <span className="pt-pre__trust">Trust</span>
            <span className="pt-pre__funds">Funds</span>
          </p>

          <p className="pt-pre__tagline">
            Safe <span className="pt-pre__dot">•</span> Smart{" "}
            <span className="pt-pre__dot">•</span> Global
          </p>
        </div>

        {status === "loading" ? (
          <>
            <div className="pt-pre__bar" aria-hidden="true">
              <span ref={barRef} />
            </div>
            <p role="status" aria-live="polite" className="pt-sr-only">
              {announcement}
            </p>
          </>
        ) : (
          <div className="pt-pre__error" role="alert">
            <p>
              We’re having trouble loading PipsTrust. Check your connection and try again.
            </p>
            <div className="pt-pre__actions">
              <button
                ref={retryRef}
                type="button"
                className="pt-pre__btn pt-pre__btn--primary"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
              <button type="button" className="pt-pre__btn" onClick={() => continueRef.current()}>
                Continue anyway
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
