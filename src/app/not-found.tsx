import Link from "next/link";
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-24 text-center text-white">
      <div className="container-x"><p className="eyebrow !text-gold">Error 404</p><h1 className="mt-4 text-5xl md:text-7xl">Page not found</h1>
        <p className="mx-auto mt-5 max-w-md text-white/65">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-4"><Link href="/" className="btn btn-gold">Home</Link><Link href="/projects" className="btn btn-outline">Projects</Link></div></div>
    </section>
  );
}
