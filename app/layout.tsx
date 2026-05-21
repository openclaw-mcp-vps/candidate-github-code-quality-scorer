import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Code Quality Scorer — Hire Better Developers",
  description: "Analyze candidate GitHub repos for code quality, documentation, and commit patterns. Generate hiring-focused reports instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="aa450e69-dbc2-4dcd-9bcf-e1d51e1b8e9c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
