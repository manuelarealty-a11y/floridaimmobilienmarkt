"use client";

import { useEffect, useState } from "react";
import { MetaPixel } from "./meta-pixel";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem("fim-cookie-consent-v2");
    if (!consent) setVisible(true);
    // Jeder Link/Button kann den Banner erneut öffnen: window.dispatchEvent(new Event("open-cookie-settings"))
    const reopen = () => setVisible(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  const accept = (value: "all" | "necessary") => {
    window.localStorage.setItem("fim-cookie-consent-v2", value);
    // Auswahl an Google Consent Mode v2 (Analytics + Werbung) weitergeben,
    // sofern gtag geladen ist.
    try {
      const w = window as unknown as {
        gtag?: (...args: unknown[]) => void;
      };
      if (typeof w.gtag === "function") {
        const granted = value === "all" ? "granted" : "denied";
        w.gtag("consent", "update", {
          analytics_storage: granted,
          ad_storage: granted,
          ad_user_data: granted,
          ad_personalization: granted,
        });
      }
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event("cookie-consent-updated"));
    setVisible(false);
  };

  if (!visible) {
    return (
      <>
        <MetaPixel />
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="fixed bottom-3 left-3 z-40 rounded-full border border-stone-300 bg-white/95 px-3 py-1.5 text-[11px] text-stone-700 shadow hover:bg-stone-100"
        >
          🍪 Cookie-Einstellungen
        </button>
      </>
    );
  }

  return (
    <>
      <MetaPixel />
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-stone-200 bg-white/95 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-stone-600">
            🍪 Wir verwenden Cookies, um Ihnen das beste Erlebnis zu bieten und
            unsere Website zu verbessern. Notwendige Cookies sind immer aktiv.
            Mit „Alle akzeptieren“ erlauben Sie zusätzlich Analyse-Cookies
            (Google Analytics) und Marketing-Cookies (Meta Pixel).{" "}
            <a href="/cookies" className="underline hover:text-[#0f6b5c]">
              Cookie-Richtlinie
            </a>
          </p>
          <div className="flex shrink-0 gap-3">
            <button
              onClick={() => accept("necessary")}
              className="rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-100"
            >
              Nur notwendige
            </button>
            <button
              onClick={() => accept("all")}
              className="rounded-full bg-[#0f6b5c] px-4 py-2 text-sm text-white hover:bg-[#0b5346]"
            >
              Alle akzeptieren
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
