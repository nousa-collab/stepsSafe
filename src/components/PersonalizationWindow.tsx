import { useEffect, useState, type FormEvent } from "react";
import { UserCheck, X, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  AGE_GROUP_LABELS,
} from "../data/illustratedExercises";
import {
  PREFERENCE_DIFFICULTY_LABELS,
  SEX_LABELS,
  getAgeGroupFromAge,
  type DifficultyPreference,
  type SexOption,
  type UserPersonalization,
} from "../utils/personalization";

interface PersonalizationWindowProps {
  initialValue: UserPersonalization;
  onSave: (profile: UserPersonalization) => void;
  variant?: "inline" | "modal";
  onClose?: () => void;
}

export function PersonalizationWindow({
  initialValue,
  onSave,
  variant = "inline",
  onClose,
}: PersonalizationWindowProps) {
  const [firstName, setFirstName] = useState(initialValue.firstName);
  const [lastName, setLastName] = useState(initialValue.lastName);
  const [age, setAge] = useState(String(initialValue.age || 28));
  const [sex, setSex] = useState<SexOption>(initialValue.sex);
  const [difficulty, setDifficulty] = useState<DifficultyPreference>(
    initialValue.difficulty
  );
  const [error, setError] = useState("");

  useEffect(() => {
    setFirstName(initialValue.firstName);
    setLastName(initialValue.lastName);
    setAge(String(initialValue.age || 28));
    setSex(initialValue.sex);
    setDifficulty(initialValue.difficulty);
    setError("");
  }, [initialValue]);

  useEffect(() => {
    if (variant !== "modal") return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [variant, onClose]);

  const numericAge = Number(age);
  const detectedAgeGroup =
    Number.isFinite(numericAge) && numericAge >= 18
      ? getAgeGroupFromAge(numericAge)
      : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const parsedAge = Number(age);

    if (!trimmedFirst || !trimmedLast) {
      setError("Veuillez renseigner votre nom et votre prénom.");
      return;
    }

    if (!Number.isFinite(parsedAge) || parsedAge < 18 || parsedAge > 110) {
      setError("Veuillez saisir un âge valide (entre 18 et 110 ans).");
      return;
    }

    onSave({
      firstName: trimmedFirst,
      lastName: trimmedLast,
      age: Math.round(parsedAge),
      sex,
      difficulty,
      isCompleted: true,
    });
  };

  const windowCard = (
    <div
      className={`bg-white rounded-[16px] border border-[#CBE7DD] shadow-[0_16px_42px_-12px_rgba(32,51,61,0.16)] overflow-hidden w-full ${
        variant === "modal" ? "max-w-lg max-h-[92vh] overflow-y-auto" : ""
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Window Title Bar */}
      <div className="bg-[#DFF3EC] border-b border-[#B5E2D4] px-5 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-[8px] bg-[#239B8B] text-white flex items-center justify-center shrink-0">
            <UserCheck className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#145C52] truncate">
              Profil personnalisé SafeStep
            </h2>
          </div>
        </div>

        {variant === "modal" && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre de personnalisation"
            className="min-w-[40px] min-h-[40px] rounded-[10px] bg-white/80 hover:bg-white text-[#145C52] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4" noValidate>
        <p className="text-sm sm:text-base text-[#4A5D68]">
          Renseignez vos informations pour afficher les fiches d'exercices
          illustrées adaptées à votre tranche d'âge, votre sexe et votre niveau.
        </p>

        {error && (
          <div
            role="alert"
            className="rounded-[10px] bg-[#FEE2E2] border border-[#FECACA] px-3.5 py-2.5 text-sm font-medium text-[#991B1B]"
          >
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1">
            <label
              htmlFor={`pers-firstname-${variant}`}
              className="block text-sm font-semibold text-[#20333D]"
            >
              Prénom
            </label>
            <input
              id={`pers-firstname-${variant}`}
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ex. Claire"
              className="w-full min-h-[48px] px-3.5 rounded-[10px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor={`pers-lastname-${variant}`}
              className="block text-sm font-semibold text-[#20333D]"
            >
              Nom
            </label>
            <input
              id={`pers-lastname-${variant}`}
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Ex. Moreau"
              className="w-full min-h-[48px] px-3.5 rounded-[10px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
          <div className="sm:col-span-4 space-y-1">
            <label
              htmlFor={`pers-age-${variant}`}
              className="block text-sm font-semibold text-[#20333D]"
            >
              Âge (ans)
            </label>
            <input
              id={`pers-age-${variant}`}
              type="number"
              min={18}
              max={110}
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-[10px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] tabular-nums focus:bg-white"
            />
          </div>

          <div className="sm:col-span-8 space-y-1">
            <span className="block text-sm font-semibold text-[#20333D]">
              Sexe
            </span>
            <div
              className="grid grid-cols-3 gap-2"
              role="radiogroup"
              aria-label="Sexe"
            >
              {(Object.keys(SEX_LABELS) as SexOption[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={sex === option}
                  onClick={() => setSex(option)}
                  className={`min-h-[48px] px-2 rounded-[10px] text-sm sm:text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sex === option
                      ? "bg-[#239B8B] text-white font-semibold"
                      : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                  }`}
                >
                  {SEX_LABELS[option]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {detectedAgeGroup && (
          <p className="text-sm font-medium text-[#145C52] bg-[#DFF3EC]/70 border border-[#B5E2D4] rounded-[10px] px-3.5 py-2">
            Catégorie détectée :{" "}
            <strong className="font-semibold">
              {AGE_GROUP_LABELS[detectedAgeGroup]}
            </strong>
          </p>
        )}

        <div className="space-y-1.5">
          <span className="block text-sm font-semibold text-[#20333D]">
            Niveau de difficulté souhaité
          </span>
          <div
            className="grid grid-cols-3 gap-2"
            role="radiogroup"
            aria-label="Niveau de difficulté"
          >
            {(
              Object.keys(
                PREFERENCE_DIFFICULTY_LABELS
              ) as DifficultyPreference[]
            ).map((level) => (
              <button
                key={level}
                type="button"
                role="radio"
                aria-checked={difficulty === level}
                onClick={() => setDifficulty(level)}
                className={`min-h-[48px] px-2 rounded-[10px] text-sm sm:text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  difficulty === level
                    ? "bg-[#20333D] text-white font-semibold"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                }`}
              >
                {PREFERENCE_DIFFICULTY_LABELS[level]}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          {initialValue.isCompleted ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          ) : (
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          )}
          <span>Afficher mes exercices illustrés</span>
        </button>
      </form>
    </div>
  );

  if (variant === "modal") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20333D]/55 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label="Fenêtre de profil personnalisé"
        onClick={onClose}
      >
        {windowCard}
      </div>
    );
  }

  return windowCard;
}
