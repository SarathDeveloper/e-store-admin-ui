import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Leela Tailor's Admin Panel",
    template: "%s | Leela Tailor's Admin"
  },
  description: "Experience premium custom tailoring admin panel.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-background antialiased">
        {children}
      </body>
    </html>
  );
}
