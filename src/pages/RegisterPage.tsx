import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, ShieldPlus } from "lucide-react";
import {
  useLocalStorage,
  USER_PROFILE_KEY,
  defaultUserProfile,
  type UserProfile,
} from "../hooks/useLocalStorage";

export function RegisterPage() {
  const navigate = useNavigate();
  const [, setUser] = useLocalStorage<UserProfile>(
    USER_PROFILE_KEY,
    defaultUserProfile
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [comfortLevel, setComfortLevel] = useState<"beginner" | "intermediate">(
    "beginner"
  );
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || password.length < 4) {
      setError(
        "Veuillez indiquer votre nom, un e-mail valide et un mot de passe (4 caractères minimum)."
      );
      return;
    }

    setUser({
      name: name.trim(),
      email: email.trim(),
      weeklyTargetSessions: 5,
      comfortLevel,
      isAuthenticated: true,
    });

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
            Créer un compte SafeStep
          </h1>
          <p className="text-base text-[#4A5D68]">
            Enregistrez votre programme et votre progression sur cet appareil.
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
              htmlFor="register-name"
              className="block text-base font-semibold text-[#20333D]"
            >
              Nom complet
            </label>
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. Claire Moreau"
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-email"
              className="block text-base font-semibold text-[#20333D]"
            >
              Adresse e-mail
            </label>
            <input
              id="register-email"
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
              htmlFor="register-level"
              className="block text-base font-semibold text-[#20333D]"
            >
              Niveau de départ
            </label>
            <select
              id="register-level"
              value={comfortLevel}
              onChange={(e) =>
                setComfortLevel(e.target.value as "beginner" | "intermediate")
              }
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            >
              <option value="beginner">Débutant (mouvements avec appui)</option>
              <option value="intermediate">Intermédiaire</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-password"
              className="block text-base font-semibold text-[#20333D]"
            >
              Mot de passe
            </label>
            <input
              id="register-password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="4 caractères minimum"
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <UserPlus className="w-5 h-5" aria-hidden="true" />
            <span>Créer mon compte</span>
          </button>
        </form>

        <p className="text-center text-base text-[#4A5D68]">
          Déjà inscrit(e) ?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#239B8B] hover:underline"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
