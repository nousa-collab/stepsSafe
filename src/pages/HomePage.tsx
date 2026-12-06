import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  BookOpen,
  Scale,
  Dumbbell,
  Activity,
  Move,
  UserCheck,
  FileText,
  SlidersHorizontal,
} from "lucide-react";
import {
  exercises,
  CATEGORY_LABELS,
  CATEGORY_DESCRIPTIONS,
  DIFFICULTY_LABELS,
  type Exercise,
} from "../data/exercises";
import {
  AGE_GROUP_LABELS,
  illustratedExercises,
} from "../data/illustratedExercises";
import { PersonalizationWindow } from "../components/PersonalizationWindow";
import { ExerciseVisual } from "../components/ExerciseVisual";
import {
  ExerciseModal,
  type ModalExerciseItem,
} from "../components/ExerciseModal";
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
  getPersonalizedIllustrations,
  type UserPersonalization,
} from "../utils/personalization";

const categoryCards: Array<{
  key: Exercise["category"];
  icon: typeof Scale;
}> = [
  { key: "balance", icon: Scale },
  { key: "strength", icon: Dumbbell },
  { key: "posture", icon: Activity },
  { key: "mobility", icon: Move },
];

export function HomePage() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [eduImgError, setEduImgError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeExercise, setActiveExercise] =
    useState<ModalExerciseItem | null>(null);
  const guidesSectionRef = useRef<HTMLElement | null>(null);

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

  const personalizedResult = useMemo(() => {
    if (!personalization.isCompleted) return null;
    return getPersonalizedIllustrations(personalization, illustratedExercises);
  }, [personalization]);

  const handleSavePersonalization = (profile: UserPersonalization) => {
    setPersonalization(profile);
    setUser((prev) => ({
      ...prev,
      name: `${profile.firstName} ${profile.lastName}`.trim(),
      comfortLevel:
        profile.difficulty === "beginner" ? "beginner" : "intermediate",
    }));
    setIsModalOpen(false);
    window.setTimeout(() => {
      guidesSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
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
    <div className="space-y-16 sm:space-y-20 pb-8">
      {/* Medical Disclaimer Banner */}
      <section
        aria-label="Information médicale"
        className="pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="rounded-[14px] bg-[#DFF3EC] border border-[#B5E2D4] px-5 py-4 flex items-start sm:items-center gap-3.5 text-[#145C52]">
          <AlertCircle
            className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0 text-[#239B8B]"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-base font-medium leading-snug">
            <strong className="font-semibold">Repère médical :</strong> Tous les
            exercices SafeStep privilégient les mouvements lents, avec appui
            stable et sans torsion forcée. Demandez toujours l'accord de votre
            médecin avant de démarrer.
          </p>
        </div>
      </section>

      {/* Hero Section with Small Personalization Window */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm sm:text-base font-semibold text-[#239B8B]">
              Ostéoporose · Guides illustrés par âge et sexe
            </p>

            <h1
              className="font-bold text-[#20333D] leading-[1.12] tracking-tight"
              style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
            >
              Renforcez votre équilibre et vos os en toute sécurité
            </h1>

            <p className="text-lg text-[#4A5D68] leading-relaxed max-w-xl">
              SafeStep sélectionne des fiches d'exercices illustrées selon votre
              tranche d'âge (moins de 35 ans ou 35 ans et plus), votre sexe et
              votre niveau de difficulté, avec contre-indications explicites.
            </p>

            {personalization.isCompleted ? (
              <div className="rounded-[14px] bg-white border border-[#CBE7DD] p-5 space-y-4 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#239B8B] inline-flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Profil enregistré</span>
                  </p>
                  <p className="text-lg font-bold text-[#20333D]">
                    {personalization.firstName} {personalization.lastName}
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5D68] tabular-nums">
                    {personalization.age} ans (
                    {
                      AGE_GROUP_LABELS[
                        personalization.age < 35 ? "under35" : "over35"
                      ]
                    }
                    ) · {SEX_LABELS[personalization.sex]} · Niveau{" "}
                    {PREFERENCE_DIFFICULTY_LABELS[personalization.difficulty]}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    to="/videos"
                    className="min-h-[48px] px-5 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>Voir les fiches illustrées</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="min-h-[48px] px-5 py-3 rounded-[12px] bg-[#F8FAF9] border border-[#DDE7E3] hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <SlidersHorizontal
                      className="w-4 h-4 text-[#239B8B]"
                      aria-hidden="true"
                    />
                    <span>Modifier mon profil</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/program"
                  className="min-h-[48px] px-6 py-3.5 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Accéder à mon programme</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/exercises"
                  className="min-h-[48px] px-6 py-3.5 rounded-[12px] bg-white border border-[#DDE7E3] hover:bg-[#DFF3EC] hover:border-[#B5E2D4] text-[#20333D] font-semibold text-base inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  Explorer les exercices
                </Link>
              </div>
            )}

            <div className="pt-4 border-t border-[#DDE7E3] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-[#4A5D68] tabular-nums">
              <span className="inline-flex items-center gap-2 font-medium text-[#20333D]">
                <ShieldCheck
                  className="w-5 h-5 text-[#239B8B]"
                  aria-hidden="true"
                />
                Guides illustrés étape par étape
              </span>
              <span aria-hidden="true">·</span>
              <span>Catégories &lt; 35 ans / ≥ 35 ans</span>
              <span aria-hidden="true">·</span>
              <span>Suivi hebdomadaire inclus</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center">
            {!personalization.isCompleted ? (
              <PersonalizationWindow
                initialValue={personalization}
                onSave={handleSavePersonalization}
                variant="inline"
              />
            ) : (
              <div className="w-full h-full min-h-[280px] sm:min-h-[380px] rounded-[16px] overflow-hidden border border-[#DDE7E3] bg-[#DFF3EC] shadow-[0_12px_36px_-12px_rgba(32,51,61,0.12)]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_osteoporosis_wellness_1796328079441.jpg"
                    alt="Femme pratiquant un exercice d'équilibre debout en s'appuyant sur le dossier d'une chaise stable dans un salon lumineux"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#DFF3EC] to-[#F8FAF9]">
                    <ShieldCheck
                      className="w-14 h-14 text-[#239B8B] mb-4"
                      aria-hidden="true"
                    />
                    <p className="text-xl font-semibold text-[#20333D]">
                      Mouvement sécurisé avec appui stable
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Personalized Illustrated Pictures Section */}
      {personalization.isCompleted && personalizedResult && (
        <section
          ref={guidesSectionRef}
          aria-label="Exercices illustrés adaptés à votre profil"
          className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-7 scroll-mt-24"
        >
          <div className="bg-white rounded-[16px] border border-[#CBE7DD] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-sm font-semibold text-[#239B8B]">
                {AGE_GROUP_LABELS[personalizedResult.ageGroup]} ·{" "}
                {SEX_LABELS[personalization.sex]} ·{" "}
                {PREFERENCE_DIFFICULTY_LABELS[personalization.difficulty]}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#20333D]">
                Exercices illustrés pour {personalization.firstName}{" "}
                {personalization.lastName}
              </h2>
              <p className="text-base text-[#4A5D68]">
                {personalizedResult.guidanceNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal
                  className="w-4 h-4 text-[#239B8B]"
                  aria-hidden="true"
                />
                <span>Ajuster le profil</span>
              </button>

              <Link
                to="/videos"
                className="min-h-[48px] px-5 py-2.5 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Toutes les fiches illustrées</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalizedResult.recommended.map(({ exercise, matchReason }) => (
                <article
                  key={exercise.id}
                  className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-5 flex flex-col justify-between gap-4"
                >
                  <ExerciseVisual
                    title={exercise.title}
                    durationMinutes={exercise.durationMinutes}
                    category={exercise.category}
                    imageUrl={exercise.imageUrl}
                    imageAlt={exercise.imageAlt}
                    compact
                  />

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A5D68] font-medium tabular-nums">
                      <span className="text-[#239B8B] font-semibold">
                        {CATEGORY_LABELS[exercise.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{DIFFICULTY_LABELS[exercise.difficulty]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exercise.durationMinutes} min</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#20333D] leading-snug">
                      {exercise.title}
                    </h3>

                    <p className="text-sm font-medium text-[#145C52]">
                      {matchReason}
                    </p>

                    <div className="flex items-start gap-2 rounded-[10px] bg-[#DFF3EC] border border-[#B5E2D4] px-3.5 py-2.5 text-[#145C52]">
                      <ShieldCheck
                        className="w-4 h-4 shrink-0 mt-0.5 text-[#239B8B]"
                        aria-hidden="true"
                      />
                      <p className="text-xs sm:text-sm font-semibold leading-snug">
                        {exercise.safetyNote}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveExercise(exercise)}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
        </section>
      )}

      {/* How it works: 3 Steps */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#20333D]">
            Comment fonctionne SafeStep
          </h2>
          <p className="text-base sm:text-lg text-[#4A5D68]">
            Un accompagnement structuré en trois étapes simples pour pratiquer
            à votre rythme, sans gestes brusques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-7 space-y-3">
            <p className="text-sm font-semibold text-[#239B8B] tabular-nums">
              01. Personnaliser votre profil
            </p>
            <h3 className="text-xl font-semibold text-[#20333D]">
              Indiquez votre âge, sexe et difficulté
            </h3>
            <p className="text-base text-[#4A5D68] leading-relaxed">
              La plateforme oriente votre sélection selon votre tranche d'âge
              (moins de 35 ans ou 35 ans et plus) et votre sexe.
            </p>
          </article>

          <article className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-7 space-y-3">
            <p className="text-sm font-semibold text-[#239B8B] tabular-nums">
              02. Suivre les fiches illustrées
            </p>
            <h3 className="text-xl font-semibold text-[#20333D]">
              Visualisez chaque posture étape par étape
            </h3>
            <p className="text-base text-[#4A5D68] leading-relaxed">
              Chaque fiche présente le positionnement du corps, les appuis à
              utiliser et les contre-indications à vérifier avant de démarrer.
            </p>
          </article>

          <article className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-7 space-y-3">
            <p className="text-sm font-semibold text-[#239B8B] tabular-nums">
              03. Suivre votre régularité
            </p>
            <h3 className="text-xl font-semibold text-[#20333D]">
              Validez vos séances et observez vos progrès
            </h3>
            <p className="text-base text-[#4A5D68] leading-relaxed">
              Enregistrez chaque séance réalisée en un clic pour visualiser
              votre constance sur le tableau de bord et la partager avec votre
              praticien.
            </p>
          </article>
        </div>
      </section>

      {/* Category Overview */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#20333D]">
              Les 4 piliers du programme
            </h2>
            <p className="text-base sm:text-lg text-[#4A5D68]">
              Sélectionnez une catégorie pour consulter les exercices associés.
            </p>
          </div>
          <Link
            to="/exercises"
            className="text-base font-semibold text-[#239B8B] hover:text-[#1C7F72] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Voir tous les exercices</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryCards.map(({ key, icon: Icon }) => {
            const count = exercises.filter((e) => e.category === key).length;
            return (
              <Link
                key={key}
                to={`/exercises?category=${key}`}
                className="group bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 flex flex-col justify-between gap-5 hover:border-[#239B8B] transition-colors"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-[12px] bg-[#DFF3EC] text-[#239B8B] flex items-center justify-center">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#20333D] group-hover:text-[#239B8B] transition-colors">
                    {CATEGORY_LABELS[key]}
                  </h3>
                  <p className="text-base text-[#4A5D68] leading-relaxed">
                    {CATEGORY_DESCRIPTIONS[key]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EBF2EE] flex items-center justify-between text-sm font-semibold text-[#239B8B] tabular-nums">
                  <span>{count} exercices validés</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Education Highlight */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 min-h-[240px] bg-[#DFF3EC]">
            {!eduImgError ? (
              <img
                src="/src/assets/images/education_bone_health_1796328079290.jpg"
                alt="Kinésithérapeute accompagnant une patiente sur sa posture assise en cabinet"
                referrerPolicy="no-referrer"
                onError={() => setEduImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8">
                <BookOpen
                  className="w-12 h-12 text-[#239B8B]"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#239B8B]">
              Éducation thérapeutique
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#20333D]">
              Comprendre l'ostéoporose et protéger sa colonne au quotidien
            </h2>
            <p className="text-base text-[#4A5D68] leading-relaxed">
              Consultez nos fiches pratiques rédigées pour clarifier les gestes
              bénéfiques, les amplitudes à respecter et l'aménagement sécurisé
              de votre espace d'exercice à la maison.
            </p>
            <div>
              <Link
                to="/education"
                className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#DFF3EC] hover:bg-[#CBE7DD] text-[#145C52] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Lire les articles médicaux</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <PersonalizationWindow
          initialValue={personalization}
          onSave={handleSavePersonalization}
          variant="modal"
          onClose={() => setIsModalOpen(false)}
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
