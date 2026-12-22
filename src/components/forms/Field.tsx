export function Field({ label, error, children, id, icon: Icon }: { label: string; error?: string; children: React.ReactNode; id: string; icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }> }) {
  return (
    <div className="enq-field">
      <label htmlFor={id} className="mb-1 block text-[0.7rem] font-medium uppercase tracking-[0.16em] opacity-70">{label}</label>
      {Icon ? <div className="enq-ico"><Icon size={17} strokeWidth={1.4} className="enq-ico-svg" />{children}</div> : children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-[#b3261e]">{error}</p>}
    </div>
  );
}
export function Status({ state }: { state: { kind: "ok" | "err" | "unconfigured"; text: string; wa?: string } | null }) {
  if (!state) return null;
  const tone = state.kind === "ok" ? "border-green-700/40 bg-green-50 text-green-900" : "border-[#b3261e]/40 bg-red-50 text-red-900";
  return (
    <div role="status" aria-live="polite" className={`border p-4 text-sm ${tone}`}>
      {state.text}
      {state.wa && <> <a className="font-medium underline" href={state.wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>.</>}
    </div>
  );
}
