import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldPlus, AlertCircle, QrCode } from "lucide-react";
import { QrCodeShare } from "./QrCodeShare";

export function Footer() {
  const [isQrOpen, setIsQrOpen] = useState(false);

  return (
    <footer className="bg-white border-t border-[#DDE7E3] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Global Medical Disclaimer Banner */}
        <div
          className="rounded-[14px] bg-[#DFF3EC] border border-[#B5E2D4] p-5 flex items-start gap-3.5 text-[#145C52]"
          role="note"
          aria-label="Avertissement médical"
        >
          <AlertCircle
            className="w-6 h-6 shrink-0 mt-0.5 text-[#239B8B]"
            aria-hidden="true"
          />
          <p className="text-base font-medium leading-relaxed">
            SafeStep est un outil éducatif et ne remplace pas un avis médical.
            Consultez toujours un professionnel de santé avant de commencer un
            programme d'exercice. Arrêtez immédiatement en cas de douleur.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-xl font-bold text-[#20333D]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="w-8 h-8 rounded-[8px] bg-[#239B8B] text-white flex items-center justify-center">
                <ShieldPlus className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>SafeStep</span>
            </Link>
            <p className="text-base text-[#4A5D68] max-w-sm leading-relaxed">
              Plateforme d'exercices adaptés pour accompagner la santé osseuse,
              l'équilibre et la posture au quotidien.
            </p>
            <button
              type="button"
              onClick={() => setIsQrOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-[10px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-sm font-semibold text-[#145C52] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
              <span>QR Code d'accès mobile</span>
            </button>
          </div>

          <div>
            <h4 className="text-base font-semibold text-[#20333D] mb-3">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link
                  to="/exercises"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Bibliothèque d'exercices
                </Link>
              </li>
              <li>
                <Link
                  to="/videos"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Fiches illustrées
                </Link>
              </li>
              <li>
                <Link
                  to="/education"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Informations médicales
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-[#20333D] mb-3">
              Espace personnel
            </h4>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link
                  to="/program"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Mon programme hebdomadaire
                </Link>
              </li>
              <li>
                <Link
                  to="/progress"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Tableau de bord et progrès
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Paramètres du profil
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-[#4A5D68] hover:text-[#239B8B] transition-colors"
                >
                  Connexion / Inscription
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#DDE7E3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#4A5D68]">
          <p>© {new Date().getFullYear()} SafeStep. Tous droits réservés.</p>
          <p>Conçu pour un mouvement sûr et accessible.</p>
        </div>
      </div>

      {isQrOpen && (
        <QrCodeShare variant="modal" onClose={() => setIsQrOpen(false)} />
      )}
    </footer>
  );
}
