import { Link } from "react-router-dom";
import { Home, Dumbbell } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
      <p className="text-lg font-bold text-[#239B8B] tabular-nums">Erreur 404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#20333D]">
        Cette page est introuvable
      </h1>
      <p className="text-lg text-[#4A5D68] max-w-lg mx-auto">
        Le lien que vous avez suivi semble expiré ou incorrect. Vous pouvez
        revenir à l'accueil ou explorer les exercices adaptés.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          to="/"
          className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center gap-2 whitespace-nowrap"
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span>Retour à l'accueil</span>
        </Link>
        <Link
          to="/exercises"
          className="min-h-[48px] px-6 py-3 rounded-[12px] bg-white border border-[#DDE7E3] hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center gap-2 whitespace-nowrap"
        >
          <Dumbbell className="w-5 h-5 text-[#239B8B]" aria-hidden="true" />
          <span>Voir les exercices</span>
        </Link>
      </div>
    </div>
  );
}
