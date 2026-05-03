import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Navigator — Voice-Guided IDE for Visually Impaired Developers",
  description: "Screen reader optimized VS Code extension with voice commands for code navigation and editing. Built for visually impaired developers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="da6e1e61-841e-4512-ace7-548f1fd3ed8b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
