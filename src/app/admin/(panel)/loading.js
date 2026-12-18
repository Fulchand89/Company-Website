export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-label="Loading admin page">
      <div className="space-y-2">
        <div className="h-7 w-56 rounded-lg bg-zinc-800" />
        <div className="h-4 w-80 rounded-lg bg-zinc-800/70" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-28 rounded-2xl bg-[#161618] border border-gray-800" />
        <div className="h-28 rounded-2xl bg-[#161618] border border-gray-800" />
        <div className="h-28 rounded-2xl bg-[#161618] border border-gray-800" />
      </div>
      <div className="h-72 rounded-3xl bg-[#161618] border border-gray-800" />
    </div>
  );
}
