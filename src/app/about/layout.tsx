// About page has its own layout to hide the global Footer
// (the page is a full-screen scroll story that handles its own closing section)
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
