import { useMemo, useState } from "react";
import { ShieldCheck, FileText } from "lucide-react";
import {
  exercises,
  CATEGORY_LABELS,
  type Exercise,
} from "../data/exercises";
import { VideoPlayer } from "../components/VideoPlayer";
import { ExerciseModal } from "../components/ExerciseModal";
import {
  useLocalStorage,
  ACTIVITY_LOGS_KEY,
  createSeedActivityLogs,
  formatLocalDate,
  type ActivityLog,
} from "../hooks/useLocalStorage";

const categoryTabs: Array<{ value: "all" | Exercise["category"]; label: string }> = [
  { value: "all", label: "Toutes les vidéos" },
  { value: "balance", label: CATEGORY_LABELS.balance },
  { value: "strength", label: CATEGORY_LABELS.strength },
  { value: "posture", label: CATEGORY_LABELS.posture },
  { value: "mobility", label: CATEGORY_LABELS.mobility },
];

export function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | Exercise["category"]
  >("all");
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);

  const [, setActivityLogs] = useLocalStorage<ActivityLog[]>(
    ACTIVITY_LOGS_KEY,
    createSeedActivityLogs
  );

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "all") return exercises;
    return exercises.filter((ex) => ex.category === selectedCategory);
  }, [selectedCategory]);

  const handleLogExercise = (exercise: Exercise) => {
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
          Vidéos de démonstration guidées
        </h1>
        <p className="text-lg text-[#4A5D68]">
          Utilisez le minuteur intégré sur chaque vignette ou ajoutez votre
          propre lien YouTube pour afficher la vidéo directement, puis ouvrez la
          fiche complète pour vérifier les contre-indications.
        </p>
      </div>

      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filtrer les vidéos par catégorie"
      >
        {categoryTabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setSelectedCategory(tab.value)}
            className={`min-h-[48px] px-5 py-2.5 rounded-[12px] text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === tab.value
                ? "bg-[#239B8B] text-white font-semibold"
                : "bg-white text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {filteredVideos.map((exercise) => (
          <article
            key={exercise.id}
            className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <VideoPlayer
              exerciseId={exercise.id}
              videoUrl={exercise.videoUrl}
              title={exercise.title}
              durationMinutes={exercise.durationMinutes}
              category={exercise.category}
            />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#4A5D68] tabular-nums">
                <span className="font-semibold text-[#239B8B]">
                  {CATEGORY_LABELS[exercise.category]}
                </span>
                <span className="font-medium text-[#20333D]">
                  Durée estimée : {exercise.durationMinutes} min
                </span>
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
                <FileText className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
                <span>Consignes et contre-indications</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <ExerciseModal
        exercise={activeExercise}
        onClose={() => setActiveExercise(null)}
        onLogExercise={handleLogExercise}
      />
    </div>
  );
}
