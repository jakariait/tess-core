// Yellow "fill in before going live" marker. Delete usages once the content is final.
export default function Todo({ children }) {
  return (
    <span className="rounded bg-note-bg px-1.5 py-px text-[0.9em] text-note-text">{children}</span>
  );
}
