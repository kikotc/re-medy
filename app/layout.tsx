import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import DesktopNav from "@/components/DesktopNav";
import AuroraBackground from "@/components/AuroraBackground";

export const metadata: Metadata = {
  title: "re-medy",
  description: "Medication safety and adherence app",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <AuroraBackground />
        <DesktopNav />
        <main className="relative z-10 mx-auto min-h-[100dvh] max-w-md px-4 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(7rem+env(safe-area-inset-bottom))] md:max-w-5xl md:px-8 md:pt-24 md:pb-8">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}