import type { Metadata } from "next";
import { Suspense } from "react";
import SideNavbar from "@/components/layouts/side-navbar";
import MainLayout from "@/components/layouts/main-layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Operra — Customer support, made clear",
  description:
    "A calmer workspace for customer conversations, team performance, and support operations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className="min-h-svh bg-background">
          <Suspense fallback={<aside aria-hidden="true" className="fixed inset-y-0 left-0 z-20 w-14 border-r bg-card sm:w-[68px] lg:w-[252px]" />}>
            <SideNavbar />
          </Suspense>
          <MainLayout>{children}</MainLayout>
        </div>
      </body>
    </html>
  );
}
