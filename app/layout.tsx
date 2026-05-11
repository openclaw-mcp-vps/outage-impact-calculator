import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outage Impact Calculator — Know Your Real Cost Instantly",
  description: "Calculate real business impact of service outages instantly. Map S3, GCP, and other dependencies to revenue loss in real time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4f29a9bd-edfe-49e4-a2f8-04b9869c6419"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
