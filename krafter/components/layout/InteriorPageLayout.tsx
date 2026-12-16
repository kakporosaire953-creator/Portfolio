import type { ReactNode } from "react";

/** Shared reading frame, not a second typography system. No homepage usage. */
export function InteriorPageLayout({
  children,
  kind,
}: {
  children: ReactNode;
  kind: string;
}) {
  return (
    <div className={`interior-page interior-page--${kind}`}>{children}</div>
  );
}
