import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation, profile } from "../../data/portfolio.js";
import ArrowIcon from "../icons/ArrowIcon.jsx";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-ink/90 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link
          aria-label={`${profile.name} home`}
          className="font-sans text-[19px] font-bold tracking-[-0.08em] text-paper transition-colors hover:text-lilac"
          to="/"
        >
          {profile.initials}<span className="text-lilac">.</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.slice(0, 3).map((item) => (
            <NavLink
              className={({ isActive }) =>
                `nav-link ${isActive ? "text-lilac" : ""}`
              }
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <NavLink
          className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[13px] font-medium text-paper transition-all hover:border-lilac/60 hover:bg-lilac/10 md:inline-flex"
          to="/contact"
        >
          Let&apos;s talk <ArrowIcon className="h-4 w-4 text-lilac" />
        </NavLink>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-paper md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span className="relative block h-3.5 w-[18px]">
            <span className={`menu-line top-0 ${menuOpen ? "menu-line-first-open" : ""}`} />
            <span className={`menu-line top-[6px] ${menuOpen ? "menu-line-middle-open" : ""}`} />
            <span className={`menu-line top-3 ${menuOpen ? "menu-line-last-open" : ""}`} />
          </span>
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-white/[0.07] bg-ink px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-1">
            {navigation.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white/[0.04] ${
                    isActive ? "text-lilac" : "text-paper/75 hover:text-paper"
                  }`
                }
                key={item.to}
                onClick={() => setMenuOpen(false)}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
