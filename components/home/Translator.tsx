"use client"

import { useEffect } from "react"

export default function Translator() {

   useEffect(() => {
      const w = window as any;

      w.gtranslateSettings = {
         default_language: "en",
         wrapper_selector: ".gtranslate_wrapper",
         flag_style: "3d",
      };

      w.googleTranslateElementInit = function () {
         try {
            if (w.google?.translate?.TranslateElement) {
               new w.google.translate.TranslateElement(
                  { pageLanguage: "en" },
                  "google_translate_element"
               );
            }
         } catch {

         }
      };

      w.changeLanguageByValue = function (language: string) {
         const selectField = document.querySelector<HTMLSelectElement>(
            "#google_translate_element select"
         );

         if (!selectField) return;

         const option = Array.from(selectField.options).find(
            (item) => item.value === language
         );

         if (option) {
            selectField.value = option.value;
            selectField.dispatchEvent(new Event("change", { bubbles: true }));
         }
      };

      const scripts = [
         "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",
         "https://cdn.gtranslate.net/widgets/latest/float.js",
      ];

      const addedScripts: HTMLScriptElement[] = [];

      scripts.forEach((src) => {
         const script = document.createElement("script");
         script.src = src
         script.async = true
         document.body.appendChild(script)
         addedScripts.push(script)
      });

      return () => {
         addedScripts.forEach((script) => {
            script.onload = null
            script.onerror = null
            script.remove()
         })
      };
   }, [])

   return(
      <div className="">
         <div id="google_translate_element" style={{ display: "none" }} />
         <div className="gtranslate_wrapper" />
      </div>
   )
}