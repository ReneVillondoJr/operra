import { Suspense, type ReactNode } from "react";
import SideNavbar from "@/components/layouts/side-navbar";
import MainLayout from "@/components/layouts/main-layout";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-svh bg-background">
    <Suspense fallback={<aside aria-hidden="true" className="fixed inset-y-0 left-0 z-20 w-14 border-r bg-card sm:w-[68px] lg:w-[252px]" />}>
      <SideNavbar />
    </Suspense>
    <MainLayout>{children}</MainLayout>
  </div>;
}
