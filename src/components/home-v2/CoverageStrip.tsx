const sources = [
  "Medicare NCDs",
  "Local Coverage Determinations",
  "Local Coverage Articles",
  "Commercial payer medical policy",
];

export default function CoverageStrip() {
  return (
    <div className="border-y" style={{ borderColor: "var(--border)", background: "var(--header-bg)" }}>
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-[22px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
          Checks every request against
        </span>
        <ul className="m-0 flex list-none flex-wrap items-center gap-x-8 gap-y-3 p-0">
          {sources.map((s) => (
            <li key={s} className="inline-flex items-center gap-2.5 text-[15px] font-semibold">
              <span aria-hidden="true" className="h-[5px] w-[5px] rounded-full" style={{ background: "var(--blue-mid)" }} />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
