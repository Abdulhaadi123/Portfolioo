"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Which contact route actually brings enquiries? One delegated click listener covers every contact link on the
// site, so no component needs to know about analytics. Page views are always counted; custom events show up in
// Vercel Analytics on plans that include them (Pro and above) and are ignored otherwise.
const EVENTS = [
  ["email_click", (a) => a.protocol === "mailto:"],
  ["booking_click", (a) => a.dataset.track === "booking"],
  ["cv_download", (a) => a.hasAttribute("download")],
  ["linkedin_click", (a) => a.hostname.endsWith("linkedin.com")],
  ["github_click", (a) => a.hostname === "github.com"],
  ["case_study_open", (a) => a.origin === location.origin && a.pathname.startsWith("/work/")],
  ["service_page_open", (a) => a.origin === location.origin && a.pathname.startsWith("/services/")],
  ["consultation_click", (a) => a.origin === location.origin && (a.pathname === "/consultation" || a.hash === "#contact" && location.pathname === "/consultation")],
  ["start_project_click", (a) => a.origin === location.origin && (a.hash === "#contact" || a.pathname === "/contact")],
];

export default function LeadTracking() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      const hit = EVENTS.find(([, test]) => test(a));
      if (!hit) return;
      track(hit[0], { section: a.closest("section[id]")?.id ?? "page", path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
