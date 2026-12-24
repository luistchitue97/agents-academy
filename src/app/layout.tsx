import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agent Academy — Build what thinks ahead",
  description:
    "A hands-on AI agents course led by professors from MIT and engineers from Google, Microsoft, and NVIDIA. Learn to build, evaluate, and deploy agents that do real work.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
