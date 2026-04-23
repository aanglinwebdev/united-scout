import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-red-600 text-white"
        : "text-neutral-300 hover:text-white hover:bg-neutral-800"
    }`;

  return (
    <header className="border-b border-neutral-800 bg-neutral-950/95 sticky top-0 z-50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-bold tracking-wide">
          United <span className="text-red-500">Scout</span>
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/compare" className={linkClasses}>
            Compare
          </NavLink>
          <NavLink to="/players" className={linkClasses}>
            Players
          </NavLink>
        </nav>
      </div>
    </header>
  );
}