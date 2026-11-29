import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return <main className="ml-14 min-h-svh sm:ml-[68px] lg:ml-[252px]" id="overview">{children}</main>;
}
