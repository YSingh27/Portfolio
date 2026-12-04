"use client";

import { useEffect, useState } from "react";

// The page is statically prerendered, so a bare new Date() in the
// server component freezes the build year into the HTML forever.
// Render the build year for crawlers and no-JS, then correct it on
// mount. Initial client render matches the server, so no hydration
// mismatch.
export default function Year({ fallback }: { fallback: number }) {
  const [year, setYear] = useState(fallback);

  useEffect(() => {
    const current = new Date().getFullYear();
    if (current !== fallback) setYear(current);
  }, [fallback]);

  return <>{year}</>;
}
