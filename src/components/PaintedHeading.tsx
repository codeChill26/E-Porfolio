export function PaintedHeading({ children, accent }: { children: string; accent: string }) {
  const start = children.indexOf(accent);
  if (start < 0) return <h2>{children}</h2>;
  return (
    <h2>
      {children.slice(0, start)}
      <em className="paint">{accent}</em>
      {children.slice(start + accent.length)}
    </h2>
  );
}
