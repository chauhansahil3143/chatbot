import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChatBot — Your Helpful Senior Student",
  description:
    "A smart, warm, and concise AI chatbot. Ask me anything about your studies, projects, or life.",
  keywords: ["chatbot", "AI", "student", "helpful", "assistant"],
  openGraph: {
    title: "ChatBot",
    description: "Your helpful senior student, always ready to assist.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        {/* Page content */}
        {children}
      </body>
    </html>
  );
}
