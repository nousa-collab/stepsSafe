import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, ShieldPlus } from "lucide-react";
import {
  useLocalStorage,
  USER_PROFILE_KEY,
  defaultUserProfile,
  type UserProfile,
} from "../hooks/useLocalStorage";

export function LoginPage() {
  const navigate = useNavigate();
  const [user, setUser] = useLocalStorage<UserProfile>(
    USER_PROFILE_KEY,
    defaultUserProfile
  );

  const [email, setEmail] = useState(user.email || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Veuillez renseigner votre adresse e-mail et votre mot de passe.");
      return;
    }

    const derivedName =
      user.name && user.email === email.trim()
        ? user.name
        : email.split("@")[0].replace(/[._-]/g, " ");

    setUser((prev) => ({
      ...prev,
      name:
        derivedName.charAt(0).toUpperCase() + derivedName.slice(1) ||
        "Claire Moreau",
      email: email.trim(),
      isAuthenticated: true,
    }));

    navigate("/program");
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_8px_28px_-8px_rgba(32,51,61,0.1)] p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <div className="w-12 h-12 rounded-[12px] bg-[#DFF3EC] text-[#239B8B] flex items-center justify-center mx-auto">
            <ShieldPlus className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#20333D]">
            Connexion à SafeStep
          </h1>
          <p className="text-base text-[#4A5D68]">
            Accédez à votre programme hebdomadaire et à votre suivi d'activité.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-[12px] bg-[#FEE2E2] border border-[#FECACA] px-4 py-3 text-base font-medium text-[#991B1B]"
            >
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="login-email"
              className="block text-base font-semibold text-[#20333D]"
            >
              Adresse e-mail
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="claire@exemple.fr"
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="login-password"
              className="block text-base font-semibold text-[#20333D]"
            >
              Mot de passe
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogIn className="w-5 h-5" aria-hidden="true" />
            <span>Se connecter</span>
          </button>
        </form>

        <p className="text-center text-base text-[#4A5D68]">
          Pas encore de compte ?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#239B8B] hover:underline"
          >
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
