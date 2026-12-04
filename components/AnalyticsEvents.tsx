"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

/*
 * GA4 click events, from one delegated listener instead of per-component
 * handlers. Mounted only alongside <GoogleAnalytics> (see app/layout.tsx).
 *
 * Event params are fixed ids only. We never read a link's href or text, so no
 * email address or name can reach GA:
 * - email_click: any mailto: link. link_location = data-cta-location, else the
 *   landmark it sits in (nav / main / footer).
 * - cta_click: anything carrying data-cta. cta_id = the data-cta value,
 *   link_location as above.
 */
function locationOf(el: Element): string {
  const tagged = el.closest("[data-cta-location]")?.getAttribute("data-cta-location");
  if (tagged) return tagged;
  const landmark = el.closest("nav, main, footer");
  return landmark ? landmark.tagName.toLowerCase() : "other";
}

export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const mailto = target.closest('a[href^="mailto:" i]');
      if (mailto) {
        sendGAEvent("event", "email_click", { link_location: locationOf(mailto) });
        return;
      }

      const cta = target.closest("[data-cta]");
      if (cta) {
        sendGAEvent("event", "cta_click", {
          cta_id: cta.getAttribute("data-cta"),
          link_location: locationOf(cta),
        });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
