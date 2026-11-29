/**
 * Single source of truth for the preloader. Plain module (no "use client"),
 * so both the server layout and the client component can import real values.
 */
export const LOGO_SRC = "/images/pipstrust-logo.png";
export const PRELOADER_SEEN_KEY = "pipstrust:preloader-seen";

/**
 * Runs in <head> before first paint so a returning visitor never sees the
 * overlay flash. If your CSP forbids inline scripts, allow this exact string
 * with a sha256 hash (see layout.tsx) or serve it with a nonce.
 */
export const PRELOADER_BOOT_SCRIPT =
  `try{document.documentElement.dataset.preloader=` +
  `sessionStorage.getItem("${PRELOADER_SEEN_KEY}")?"skip":"active"}` +
  `catch(e){document.documentElement.dataset.preloader="active"}`;
