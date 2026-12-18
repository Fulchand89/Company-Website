export default function BlogPostLoading() {
  return (
    <section className="min-h-screen bg-black px-5 pb-12 pt-32">
      <div className="mx-auto max-w-6xl">
        <p role="status" className="sr-only">Loading article</p>
        <div aria-hidden="true" className="space-y-5 motion-safe:animate-pulse">
          <div className="h-5 w-24 rounded bg-slate-800" />
          <div className="h-10 w-4/5 rounded bg-slate-800" />
          <div className="h-4 w-1/2 rounded bg-slate-900" />
          <div className="aspect-[16/9] rounded-2xl bg-slate-900" />
        </div>
      </div>
    </section>
  );
}
