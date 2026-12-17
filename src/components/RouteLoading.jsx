export default function RouteLoading({ title }) {
  return (
    <section className="min-h-screen bg-[#0a0a0c] px-6 pb-16 pt-40 text-white">
      <div className="mx-auto max-w-7xl" role="status">
        <h1 className="text-center text-4xl font-bold md:text-5xl">{title}</h1>
        <span className="sr-only">Loading page</span>
        <div aria-hidden="true" className="mt-16 grid gap-6 motion-safe:animate-pulse md:grid-cols-3">
          <div className="h-40 rounded-xl bg-zinc-800" />
          <div className="h-40 rounded-xl bg-zinc-800" />
          <div className="h-40 rounded-xl bg-zinc-800" />
        </div>
      </div>
    </section>
  );
}
