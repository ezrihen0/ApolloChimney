const CLAIMS = [
  {
    title: "Licensed & Insured",
    body: "Work is performed as a licensed, insured contractor.",
  },
  {
    title: "WETT-certified inspections",
    body: "Levels 1, 2, and 3 — matched to the access the file requires.",
  },
  {
    title: "Warranty on workmanship",
    body: "Completed work is backed by a workmanship warranty.",
  },
  {
    title: "Urgent service available",
    body: "Urgent appointments within Monday–Sunday, 7:00 AM–8:00 PM.",
  },
] as const;

type TrustStripProps = {
  className?: string;
};

export function TrustStrip({ className = "" }: TrustStripProps) {
  return (
    <div className={`trust-strip ${className}`.trim()}>
      {CLAIMS.map((claim) => (
        <article key={claim.title}>
          <h3>{claim.title}</h3>
          <p style={{ margin: "0.45rem 0 0", color: "var(--muted)", fontSize: "0.92rem" }}>{claim.body}</p>
        </article>
      ))}
    </div>
  );
}
