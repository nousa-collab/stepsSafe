import { useMemo, useState } from "react";
import {
  ShieldCheck,
  FileText,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from "../data/exercises";
import {
  AGE_GROUP_LABELS,
  illustratedExercises,
  type AgeGroup,
  type TargetSex,
} from "../data/illustratedExercises";
import { ExerciseVisual } from "../components/ExerciseVisual";
import {
  ExerciseModal,
  type ModalExerciseItem,
} from "../components/ExerciseModal";
import { PersonalizationWindow } from "../components/PersonalizationWindow";
import {
  useLocalStorage,
  ACTIVITY_LOGS_KEY,
  USER_PROFILE_KEY,
  createSeedActivityLogs,
  defaultUserProfile,
  formatLocalDate,
  type ActivityLog,
  type UserProfile,
} from "../hooks/useLocalStorage";
import {
  PERSONALIZATION_KEY,
  PREFERENCE_DIFFICULTY_LABELS,
  SEX_LABELS,
  defaultPersonalization,
  getAgeGroupFromAge,
  getPersonalizedIllustrations,
  type UserPersonalization,
} from "../utils/personalization";

export function VideosPage() {
  const [personalization, setPersonalization] =
    useLocalStorage<UserPersonalization>(
      PERSONALIZATION_KEY,
      defaultPersonalization
    );
  const [, setUser] = useLocalStorage<UserProfile>(
    USER_PROFILE_KEY,
    defaultUserProfile
  );
  const [, setActivityLogs] = useLocalStorage<ActivityLog[]>(
    ACTIVITY_LOGS_KEY,
    createSeedActivityLogs
  );

  const initialAgeGroup: AgeGroup = personalization.isCompleted
    ? getAgeGroupFromAge(personalization.age)
    : "under35";
  const initialSexFilter: "all" | TargetSex =
    personalization.isCompleted && personalization.sex !== "autre"
      ? personalization.sex
      : "all";

  const [selectedAgeGroup, setSelectedAgeGroup] =
    useState<AgeGroup>(initialAgeGroup);
  const [selectedSex, setSelectedSex] = useState<"all" | TargetSex>(
    initialSexFilter
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "all" | "beginner" | "intermediate"
  >("all");
  const [activeExercise, setActiveExercise] =
    useState<ModalExerciseItem | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const personalizedSummary = useMemo(() => {
    if (!personalization.isCompleted) return null;
    return getPersonalizedIllustrations(personalization, illustratedExercises);
  }, [personalization]);

  const filteredItems = useMemo(() => {
    return illustratedExercises.filter((item) => {
      const matchesAge = item.ageGroup === selectedAgeGroup;
      const matchesSex =
        selectedSex === "all" || item.targetSex === selectedSex;
      const matchesDiff =
        selectedDifficulty === "all" || item.difficulty === selectedDifficulty;
      return matchesAge && matchesSex && matchesDiff;
    });
  }, [selectedAgeGroup, selectedSex, selectedDifficulty]);

  const handleSaveProfile = (profile: UserPersonalization) => {
    setPersonalization(profile);
    setUser((prev) => ({
      ...prev,
      name: `${profile.firstName} ${profile.lastName}`.trim(),
      comfortLevel:
        profile.difficulty === "beginner" ? "beginner" : "intermediate",
    }));
    setSelectedAgeGroup(getAgeGroupFromAge(profile.age));
    setSelectedSex(profile.sex === "autre" ? "all" : profile.sex);
    setSelectedDifficulty(
      profile.difficulty === "advanced" ? "intermediate" : profile.difficulty
    );
    setIsProfileModalOpen(false);
  };

  const handleLogExercise = (exercise: ModalExerciseItem) => {
    const newEntry: ActivityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      exerciseId: exercise.id,
      date: formatLocalDate(new Date()),
      durationMinutes: exercise.durationMinutes,
    };
    setActivityLogs((prev) => [...prev, newEntry]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#20333D]">
          Fiches d'exercices illustrées
        </h1>
        <p className="text-lg text-[#4A5D68]">
          Explorez les guides visuels organisés par tranche d'âge (moins de 35
          ans et 35 ans et plus) et par sexe, avec agrandissement de l'image et
          minuteur de pratique intégré.
        </p>
      </div>

      {/* Personalization Banner */}
      <div className="rounded-[16px] bg-white border border-[#CBE7DD] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
        {personalization.isCompleted && personalizedSummary ? (
          <>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#239B8B] inline-flex items-center gap-1.5">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  Profil actif : {personalization.firstName}{" "}
                  {personalization.lastName} · {personalization.age} ans ·{" "}
                  {SEX_LABELS[personalization.sex]} ·{" "}
                  {PREFERENCE_DIFFICULTY_LABELS[personalization.difficulty]}
                </span>
              </p>
              <p className="text-base text-[#4A5D68]">
                {personalizedSummary.guidanceNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsProfileModalOpen(true)}
              className="min-h-[48px] px-5 py-2.5 rounded-[12px] bg-[#DFF3EC] hover:bg-[#CBE7DD] text-[#145C52] font-semibold text-base inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal
                className="w-4 h-4 text-[#239B8B]"
                aria-hidden="true"
              />
              <span>Modifier mon profil</span>
            </button>
          </>
        ) : (
          <>
            <div className="space-y-1">
              <p className="text-lg font-semibold text-[#20333D]">
                Personnaliser les illustrations selon votre profil
              </p>
              <p className="text-base text-[#4A5D68]">
                Indiquez votre nom, prénom, âge, sexe et niveau de difficulté
                pour afficher automatiquement votre catégorie.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsProfileModalOpen(true)}
              className="min-h-[48px] px-5 py-2.5 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserCheck className="w-5 h-5" aria-hidden="true" />
              <span>Renseigner mon profil</span>
            </button>
          </>
        )}
      </div>

      {/* Filters: Age Category + Sex + Difficulty */}
      <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-5 sm:p-6 space-y-5 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
        {/* Age Group Tabs */}
        <div className="space-y-2">
          <span className="block text-sm font-semibold text-[#4A5D68]">
            Catégorie d'âge :
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {(["under35", "over35"] as AgeGroup[]).map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedAgeGroup(group)}
                className={`min-h-[48px] px-5 py-2.5 rounded-[12px] text-base font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedAgeGroup === group
                    ? "bg-[#239B8B] text-white"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                }`}
              >
                {AGE_GROUP_LABELS[group]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-[#EBF2EE]">
          {/* Sex Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#4A5D68] mr-1">
              Profil :
            </span>
            {(
              [
                { value: "all", label: "Femme & Homme" },
                { value: "femme", label: "Femme" },
                { value: "homme", label: "Homme" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedSex(opt.value)}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] text-sm sm:text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedSex === opt.value
                    ? "bg-[#20333D] text-white font-semibold"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#4A5D68] mr-1">
              Difficulté :
            </span>
            {(
              [
                { value: "all", label: "Tous niveaux" },
                { value: "beginner", label: "Débutant" },
                { value: "intermediate", label: "Intermédiaire" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedDifficulty(opt.value)}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] text-sm sm:text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedDifficulty === opt.value
                    ? "bg-[#239B8B] text-white font-semibold"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Illustrated Exercises Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredItems.map((exercise) => (
            <article
              key={exercise.id}
              className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <ExerciseVisual
                title={exercise.title}
                durationMinutes={exercise.durationMinutes}
                category={exercise.category}
                imageUrl={exercise.imageUrl}
                imageAlt={exercise.imageAlt}
              />

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#4A5D68] tabular-nums">
                  <span className="font-semibold text-[#239B8B]">
                    {SEX_LABELS[exercise.targetSex]} ·{" "}
                    {exercise.ageGroup === "under35"
                      ? "Moins de 35 ans"
                      : "35 ans et plus"}{" "}
                    · {CATEGORY_LABELS[exercise.category]}
                  </span>
                  <span className="font-medium text-[#20333D]">
                    {DIFFICULTY_LABELS[exercise.difficulty]} ·{" "}
                    {exercise.durationMinutes} min
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-[#20333D]">
                    {exercise.title}
                  </h2>
                  <p className="text-base text-[#4A5D68]">
                    {exercise.description}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 rounded-[12px] bg-[#DFF3EC] border border-[#B5E2D4] px-4 py-3 text-[#145C52]">
                  <ShieldCheck
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#239B8B]"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold leading-snug">
                    {exercise.safetyNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveExercise(exercise)}
                  className="w-full min-h-[48px] px-5 py-3 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileText
                    className="w-4 h-4 text-[#239B8B]"
                    aria-hidden="true"
                  />
                  <span>Consignes et contre-indications</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-8 text-center space-y-4">
          <p className="text-lg font-semibold text-[#20333D]">
            Aucune fiche illustrée pour cette combinaison de filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSex("all");
              setSelectedDifficulty("all");
            }}
            className="min-h-[48px] px-5 py-2.5 rounded-[12px] bg-[#239B8B] text-white font-semibold text-base cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

      {isProfileModalOpen && (
        <PersonalizationWindow
          initialValue={personalization}
          onSave={handleSaveProfile}
          variant="modal"
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}

      <ExerciseModal
        exercise={activeExercise}
        onClose={() => setActiveExercise(null)}
        onLogExercise={handleLogExercise}
      />
    </div>
  );
}
