"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone });

/** Current time in Multan. Renders a stable placeholder on the server to avoid hydration mismatch. */
export default function LocalTime() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{now ?? "--:--"}</time>;
}
