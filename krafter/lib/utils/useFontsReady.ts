"use client";

import { useEffect, useState } from "react";

/** The page stays readable while fonts load; only enhancement waits. */
export function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const done = () => {
      if (!cancelled) setReady(true);
    };
    if (!document.fonts || document.fonts.status === "loaded") done();
    else document.fonts.ready.then(done, done);
    return () => {
      cancelled = true;
    };
  }, []);
  return ready;
}
