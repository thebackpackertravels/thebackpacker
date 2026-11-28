import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <h1 className="text-4xl font-bold">This trail doesn’t exist</h1>
      <p className="mt-3 text-navy-800/70">The page you opened has moved or never existed.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="btn-navy">Go home</Link>
        <Link href="/trips" className="btn-outline">Browse trips</Link>
      </div>
    </section>
  );
}
