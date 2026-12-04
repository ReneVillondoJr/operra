import type { Metadata } from "next";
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
        {children}
      </body>
    </html>
  );
}
