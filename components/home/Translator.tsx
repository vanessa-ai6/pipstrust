
"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtranslateSettings?: {
      default_language: string;
      wrapper_selector: string;
      flag_style: string;
    };
  }
}

export default function Translator() {
  useEffect(() => {
    window.gtranslateSettings = {
      default_language: "en",
      wrapper_selector: ".gtranslate_wrapper",
      flag_style: "3d",
    };

    const scriptId = "gtranslate-script";

    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://cdn.gtranslate.net/widgets/latest/float.js";
    script.async = true;

    document.body.appendChild(script);
  }, []);

  return <div className="gtranslate_wrapper" />;
}
