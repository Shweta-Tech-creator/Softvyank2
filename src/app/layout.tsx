import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FooterWrapper from "@/components/FooterWrapper";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Softvyank | Premium Enterprise IT Services",
  description: "Next-Gen IT solutions for forward-thinking enterprises. Specialized in Web Development, Mobile Apps, UI/UX Design, Cloud, and AI Solutions.",
  metadataBase: new URL("https://softvyank.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" data-scroll-behavior="smooth">
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ background: "#FFFFFF", color: "#3A3A3A" }}
      >
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <FooterWrapper />
      </body>
    </html>
  );
}
