export default function LegalSection({ title, children }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </div>
  );
}

export function P({ children }) {
  return <p className="text-muted">{children}</p>;
}

export function UL({ children }) {
  return <ul className="bullets">{children}</ul>;
}
