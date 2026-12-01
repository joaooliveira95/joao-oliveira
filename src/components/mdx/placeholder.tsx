export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <aside className="placeholder-note">
      <p className="placeholder-label">Placeholder</p>
      <div>{children}</div>
    </aside>
  );
}
