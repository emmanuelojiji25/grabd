import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grab’d — Hungry on your train journey?",
  description: "Order a takeaway directly to your coach door with Grab’d.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
