import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShieldPlus } from "lucide-react";
import {
  useLocalStorage,
  USER_PROFILE_KEY,
  defaultUserProfile,
  type UserProfile,
} from "../hooks/useLocalStorage";

const navItems = [
  { to: "/", label: "Accueil" },
  { to: "/exercises", label: "Exercices" },
  { to: "/videos", label: "Illustrations" },
  { to: "/education", label: "Éducation" },
  { to: "/program", label: "Mon programme" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user] = useLocalStorage<UserProfile>(USER_PROFILE_KEY, defaultUserProfile);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#DDE7E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#20333D] whitespace-nowrap shrink-0"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <span className="w-9 h-9 rounded-[10px] bg-[#239B8B] text-white flex items-center justify-center shrink-0">
            <ShieldPlus className="w-5 h-5" aria-hidden="true" />
          </span>
          <span>SafeStep</span>
        </Link>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-base font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? "text-[#239B8B] border-[#239B8B] font-semibold"
                    : "text-[#20333D] border-transparent hover:text-[#239B8B]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={user.isAuthenticated ? "/progress" : "/login"}
            className="hidden sm:inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base whitespace-nowrap shrink-0 transition-colors"
          >
            {user.isAuthenticated ? "Mon suivi" : "Connexion"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="lg:hidden min-w-[48px] min-h-[48px] rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-[#20333D] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#DDE7E3] px-4 py-4 space-y-2">
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {[
              ...navItems,
              { to: "/progress", label: "Progression" },
              { to: "/profile", label: "Profil" },
              { to: "/contact", label: "Contact" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `min-h-[48px] px-4 rounded-[12px] flex items-center text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#DFF3EC] text-[#145C52] font-semibold"
                      : "text-[#20333D] hover:bg-[#F8FAF9]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 border-t border-[#DDE7E3] flex flex-col gap-2">
            <Link
              to={user.isAuthenticated ? "/program" : "/login"}
              onClick={() => setMobileOpen(false)}
              className="min-h-[48px] px-5 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base flex items-center justify-center"
            >
              {user.isAuthenticated ? "Accéder à mon programme" : "Connexion"}
            </Link>
            {!user.isAuthenticated && (
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="min-h-[48px] px-5 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-[#20333D] font-semibold text-base flex items-center justify-center"
              >
                Créer un compte
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
