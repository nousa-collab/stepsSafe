import type { ReactNode } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  BarChart3,
  UserCog,
  Dumbbell,
  LogOut,
  LogIn,
} from "lucide-react";
import {
  useLocalStorage,
  USER_PROFILE_KEY,
  defaultUserProfile,
  type UserProfile,
} from "../hooks/useLocalStorage";

interface DashboardLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const dashboardLinks = [
  { to: "/program", label: "Mon programme", icon: CalendarDays },
  { to: "/progress", label: "Ma progression", icon: BarChart3 },
  { to: "/profile", label: "Mon profil", icon: UserCog },
];

export function DashboardLayout({
  title,
  subtitle,
  children,
}: DashboardLayoutProps) {
  const navigate = useNavigate();
  const [user, setUser] = useLocalStorage<UserProfile>(
    USER_PROFILE_KEY,
    defaultUserProfile
  );

  const handleLogout = () => {
    setUser((prev) => ({ ...prev, isAuthenticated: false }));
    navigate("/login");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar (desktop) + Compact nav (mobile) */}
        <aside
          aria-label="Navigation du tableau de bord"
          className="w-full lg:w-64 shrink-0 bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-4 sm:p-5 space-y-5"
        >
          <div className="px-2 pb-3 border-b border-[#DDE7E3]">
            <p className="text-sm font-medium text-[#4A5D68]">Espace suivi</p>
            <p className="text-lg font-bold text-[#20333D] truncate mt-0.5">
              {user.name || "Visiteur SafeStep"}
            </p>
          </div>

          <nav className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            {dashboardLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `min-h-[48px] px-4 py-2.5 rounded-[12px] flex items-center gap-3 text-base font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-[#239B8B] text-white font-semibold"
                        : "text-[#20333D] hover:bg-[#DFF3EC] hover:text-[#145C52]"
                    }`
                  }
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#DDE7E3] space-y-2">
            <Link
              to="/exercises"
              className="min-h-[48px] px-4 py-2.5 rounded-[12px] flex items-center gap-3 text-base font-medium text-[#20333D] hover:bg-[#F8FAF9] transition-colors whitespace-nowrap"
            >
              <Dumbbell className="w-5 h-5 shrink-0 text-[#239B8B]" aria-hidden="true" />
              <span>Bibliothèque</span>
            </Link>

            {user.isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] flex items-center gap-3 text-base font-medium text-[#991B1B] hover:bg-[#FEE2E2] transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Déconnexion</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="min-h-[48px] px-4 py-2.5 rounded-[12px] flex items-center gap-3 text-base font-medium text-[#239B8B] hover:bg-[#DFF3EC] transition-colors whitespace-nowrap"
              >
                <LogIn className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Connexion</span>
              </Link>
            )}
          </div>
        </aside>

        {/* Main Workspace Viewport */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-6 sm:p-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#20333D]">
              {title}
            </h1>
            <p className="text-base text-[#4A5D68] mt-1.5">{subtitle}</p>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
