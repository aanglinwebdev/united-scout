import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-8 md:p-10 shadow-2xl">
      <p className="text-red-500 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
        Manchester United Midfield Analysis
      </p>

      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
        Compare United midfielders and transfer targets with a clean, data-first dashboard.
      </h1>

      <p className="text-neutral-300 text-lg mt-5 max-w-2xl leading-relaxed">
        Build stronger football arguments with quick player comparisons, role-based
        verdicts, and shareable visuals for your content.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/compare"
          className="bg-red-600 hover:bg-red-500 px-6 py-3 rounded-xl font-semibold transition"
        >
          Start Comparing
        </Link>

        <Link
          to="/players"
          className="border border-neutral-700 hover:border-neutral-500 px-6 py-3 rounded-xl font-semibold transition text-neutral-200"
        >
          View Players
        </Link>
      </div>
    </section>
  );
}