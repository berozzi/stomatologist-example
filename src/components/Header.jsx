import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { path: "/", label: "Strona główna" },
  { path: "/stomatologia", label: "Stomatologia" },
  { path: "/o-nas", label: "O nas" },
  { path: "/nasi-lekarze", label: "Nasi lekarze" },
  { path: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-pastel-blue-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pastel-blue-300 flex items-center justify-center text-white font-bold text-sm">
              C
            </div>
            <span className="font-heading font-semibold text-lg text-pastel-blue-700">
              Centrum Stomatologii
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white bg-pastel-blue-400"
                      : "text-text-secondary hover:text-pastel-blue-600 hover:bg-pastel-blue-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            className="md:hidden p-2 rounded-lg text-text-secondary hover:bg-pastel-blue-50"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 border-t border-pastel-blue-100 pt-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white bg-pastel-blue-400"
                      : "text-text-secondary hover:text-pastel-blue-600 hover:bg-pastel-blue-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
