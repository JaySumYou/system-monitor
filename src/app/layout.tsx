import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { WindowChrome } from "@/components/layout/WindowChrome";
import { Sidebar } from "@/components/layout/Sidebar";
import { OceanBackground } from "@/components/layout/OceanBackground";

export const metadata: Metadata = {
  title: "System Monitor",
  description: "Ocean-themed system monitoring dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="h-screen flex flex-col overflow-hidden">
        <ThemeProvider>
          <WindowChrome />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto bg-monitor-bg ambient-bg dot-grid relative">
              <OceanBackground />
              <div className="relative z-10 p-6">
                {children}
              </div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
