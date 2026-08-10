"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

// Pages where the footer should NOT be shown
const PAGES_WITHOUT_FOOTER = ["/about"];

export default function FooterWrapper() {
  const pathname = usePathname();
  if (PAGES_WITHOUT_FOOTER.includes(pathname)) return null;
  return <Footer />;
}
