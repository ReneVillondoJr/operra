import type { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <main className="min-h-svh bg-background">{children}</main>;
}
