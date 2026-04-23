import { Link } from "react-router-dom";

export default function FeaturedComparisonCard({ title, description }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 shadow-lg hover:border-red-500/40 transition">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-neutral-400 mb-4 leading-7">{description}</p>
      <Link
        to="/compare"
        className="inline-block text-red-400 font-semibold hover:text-red-300"
      >
        Open comparison →
      </Link>
    </div>
  );
}