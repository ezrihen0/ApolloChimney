import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="page-frame">
        <h1 className="display-title">This Apollo page is not published.</h1>
        <p className="lede">The URL may be a legacy path or a combination we do not index.</p>
        <p>
          <Link href="/">Return home</Link>
        </p>
      </div>
    </section>
  );
}
