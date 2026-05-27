import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Subhanshi Agrawal | Immersive Portfolio",
  description:
    "A cinematic portfolio for a full stack developer, UI/UX designer, and creative technologist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[var(--color-base)] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
