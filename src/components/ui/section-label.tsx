export function SectionLabel({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return <p className={`section-label ${tone === "dark" ? "is-dark" : ""}`}>{children}</p>;
}
