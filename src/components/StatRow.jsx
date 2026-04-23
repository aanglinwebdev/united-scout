export default function StatRow({ label, valueA, valueB, leader }) {
  const aClasses =
    leader === "A"
      ? "text-red-400 font-semibold"
      : "text-neutral-200";

  const bClasses =
    leader === "B"
      ? "text-red-400 font-semibold"
      : "text-neutral-200";

  return (
    <div className="grid grid-cols-3 items-center gap-4 border-b border-neutral-800 bg-neutral-950/40 px-4 md:px-6 py-4 last:border-b-0">
      <div className={`text-left text-base md:text-lg ${aClasses}`}>
        {valueA}
      </div>

      <div className="text-center text-[11px] md:text-sm uppercase tracking-wide text-neutral-400">
        {label}
      </div>

      <div className={`text-right text-base md:text-lg ${bClasses}`}>
        {valueB}
      </div>
    </div>
  );
}