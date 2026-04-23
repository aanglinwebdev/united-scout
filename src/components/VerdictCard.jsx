export default function VerdictCard({ verdict }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <h2 className="text-2xl md:text-3xl font-bold">Verdict</h2>
      </div>

      <p className="text-neutral-300 leading-8 text-lg">{verdict}</p>
    </div>
  );
}