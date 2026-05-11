import type { Metadata } from "next";
import { ClerkProvider, UserButton } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareerCRM — Your Job Search Command Center",
  description: "AI-powered job application tracking and career management",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-[#FAFAF7] text-[#1A1A2E] font-sans antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
