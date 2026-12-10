import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "NOCTIS — The Silent Forge", template: "%s | NOCTIS" },
  description: "A private learning space. Per aspera ad astra.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
