import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <div className="wrap prose">
        <h1>Not found</h1>
        <p>
          <Link href="/">Back to the list</Link>
        </p>
      </div>
    </section>
  );
}
