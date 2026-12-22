export default function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return <p className="inline-block border border-dashed border-gold/70 bg-gold/10 px-3 py-1 text-xs text-gold-dark">{children}</p>;
}
