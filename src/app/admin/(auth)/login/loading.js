export default function AdminLoginLoading() {
  return (
    <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-[#161618] border border-gray-800 rounded-3xl p-8 shadow-2xl animate-pulse space-y-6">
        <div className="mx-auto h-16 w-24 rounded-xl bg-zinc-800" />
        <div className="space-y-2">
          <div className="mx-auto h-6 w-40 rounded bg-zinc-800" />
          <div className="mx-auto h-4 w-64 rounded bg-zinc-800/70" />
        </div>
        <div className="space-y-4">
          <div className="h-12 rounded-xl bg-zinc-800" />
          <div className="h-12 rounded-xl bg-zinc-800" />
          <div className="h-12 rounded-xl bg-red-900/40" />
        </div>
      </div>
    </div>
  );
}
