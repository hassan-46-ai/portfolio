"use client";
export default function Error({ reset }: { reset: () => void }) { return <section className="section"><h2>This page failed to load</h2><button className="btn ghost" onClick={reset}>Try again</button></section>; }
