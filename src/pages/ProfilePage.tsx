import { useState, type FormEvent } from "react";
import { CheckCircle2, RotateCcw, Trash2, Save } from "lucide-react";
import { DashboardLayout } from "../components/DashboardLayout";
import { QrCodeShare } from "../components/QrCodeShare";
import {
  useLocalStorage,
  ACTIVITY_LOGS_KEY,
  USER_PROFILE_KEY,
  createSeedActivityLogs,
  defaultUserProfile,
  type ActivityLog,
  type UserProfile,
} from "../hooks/useLocalStorage";
import {
  PERSONALIZATION_KEY,
  defaultPersonalization,
  type UserPersonalization,
} from "../utils/personalization";

export function ProfilePage() {
  const [user, setUser] = useLocalStorage<UserProfile>(
    USER_PROFILE_KEY,
    defaultUserProfile
  );
  const [, setActivityLogs] = useLocalStorage<ActivityLog[]>(
    ACTIVITY_LOGS_KEY,
    createSeedActivityLogs
  );
  const [, setPersonalization] = useLocalStorage<UserPersonalization>(
    PERSONALIZATION_KEY,
    defaultPersonalization
  );

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [weeklyTarget, setWeeklyTarget] = useState(user.weeklyTargetSessions);
  const [comfortLevel, setComfortLevel] = useState<"beginner" | "intermediate">(
    user.comfortLevel
  );
  const [statusMessage, setStatusMessage] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: name.trim() || "Claire Moreau",
      email: email.trim() || prev.email,
      weeklyTargetSessions: weeklyTarget,
      comfortLevel,
    }));
    setStatusMessage("Vos préférences ont été enregistrées localement.");
  };

  const handleRestoreDemoLogs = () => {
    setActivityLogs(createSeedActivityLogs());
    setStatusMessage(
      "L'historique de démonstration sur 14 jours a été restauré."
    );
  };

  const handleResetAllData = () => {
    setActivityLogs([]);
    setUser(defaultUserProfile);
    setPersonalization(defaultPersonalization);
    setName(defaultUserProfile.name);
    setEmail(defaultUserProfile.email);
    setWeeklyTarget(defaultUserProfile.weeklyTargetSessions);
    setComfortLevel(defaultUserProfile.comfortLevel);
    setConfirmReset(false);
    setStatusMessage("Toutes vos données locales ont été réinitialisées.");
  };

  return (
    <DashboardLayout
      title="Mon profil et préférences"
      subtitle="Gérez vos informations locales, votre objectif hebdomadaire et les données enregistrées dans ce navigateur."
    >
      {statusMessage && (
        <div
          role="status"
          className="rounded-[14px] bg-[#DFF3EC] border border-[#B5E2D4] px-5 py-4 flex items-center gap-3 text-[#145C52]"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 text-[#239B8B]" aria-hidden="true" />
          <p className="text-base font-medium">{statusMessage}</p>
        </div>
      )}

      {/* User Preferences Form */}
      <section className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#20333D] mb-5">
          Paramètres personnels
        </h2>

        <form onSubmit={handleSaveSettings} className="space-y-5 max-w-xl">
          <div className="space-y-1.5">
            <label
              htmlFor="profile-name"
              className="block text-base font-semibold text-[#20333D]"
            >
              Nom affiché
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-email"
              className="block text-base font-semibold text-[#20333D]"
            >
              Adresse e-mail
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="profile-target"
                className="block text-base font-semibold text-[#20333D]"
              >
                Objectif hebdomadaire
              </label>
              <select
                id="profile-target"
                value={weeklyTarget}
                onChange={(e) => setWeeklyTarget(Number(e.target.value))}
                className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
              >
                <option value={3}>3 séances / semaine</option>
                <option value={4}>4 séances / semaine</option>
                <option value={5}>5 séances / semaine</option>
                <option value={6}>6 séances / semaine</option>
                <option value={7}>7 séances / semaine</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-level"
                className="block text-base font-semibold text-[#20333D]"
              >
                Niveau de confort
              </label>
              <select
                id="profile-level"
                value={comfortLevel}
                onChange={(e) =>
                  setComfortLevel(
                    e.target.value as "beginner" | "intermediate"
                  )
                }
                className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
              >
                <option value="beginner">Débutant (appui constant)</option>
                <option value="intermediate">Intermédiaire</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Enregistrer les préférences</span>
          </button>
        </form>
      </section>

      {/* Local Data Management */}
      <section className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#20333D]">
            Gestion des données locales
          </h2>
          <p className="text-base text-[#4A5D68]">
            Vos séances sont sauvegardées uniquement dans le stockage local de
            votre navigateur (localStorage).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
          <button
            type="button"
            onClick={handleRestoreDemoLogs}
            className="min-h-[48px] px-5 py-3 rounded-[12px] bg-[#DFF3EC] hover:bg-[#CBE7DD] text-[#145C52] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Restaurer les 14 jours de démonstration</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[48px] px-5 py-3 rounded-[12px] bg-[#FEE2E2] hover:bg-[#FECACA] text-[#991B1B] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Réinitialiser les données</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 p-3 rounded-[12px] bg-[#FEE2E2] border border-[#FECACA]">
              <span className="text-sm font-semibold text-[#991B1B]">
                Confirmer l'effacement complet ?
              </span>
              <button
                type="button"
                onClick={handleResetAllData}
                className="min-h-[40px] px-4 rounded-[10px] bg-[#991B1B] text-white text-sm font-semibold cursor-pointer"
              >
                Oui, tout effacer
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] px-4 rounded-[10px] bg-white text-[#20333D] text-sm font-semibold cursor-pointer"
              >
                Annuler
              </button>
            </div>
          )}
        </div>
      </section>

      {/* QR Code Access Card */}
      <QrCodeShare variant="card" />
    </DashboardLayout>
  );
}
