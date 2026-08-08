import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
        style={{ background: "#f0f7fa", color: "#00263A" }}
      >
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
