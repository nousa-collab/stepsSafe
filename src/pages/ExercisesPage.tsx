import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, RotateCcw } from "lucide-react";
import {
  exercises,
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  type Exercise,
} from "../data/exercises";
import { ExerciseCard } from "../components/ExerciseCard";
import { ExerciseModal } from "../components/ExerciseModal";
import {
  useLocalStorage,
  ACTIVITY_LOGS_KEY,
  createSeedActivityLogs,
  formatLocalDate,
  type ActivityLog,
} from "../hooks/useLocalStorage";

const categoryOptions: Array<{ value: "all" | Exercise["category"]; label: string }> = [
  { value: "all", label: "Toutes" },
  { value: "balance", label: CATEGORY_LABELS.balance },
  { value: "strength", label: CATEGORY_LABELS.strength },
  { value: "posture", label: CATEGORY_LABELS.posture },
  { value: "mobility", label: CATEGORY_LABELS.mobility },
];

const difficultyOptions: Array<{
  value: "all" | Exercise["difficulty"];
  label: string;
}> = [
  { value: "all", label: "Tous niveaux" },
  { value: "beginner", label: DIFFICULTY_LABELS.beginner },
  { value: "intermediate", label: DIFFICULTY_LABELS.intermediate },
  { value: "advanced", label: DIFFICULTY_LABELS.advanced },
];

export function ExercisesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category");
  const validCat =
    initialCat === "balance" ||
    initialCat === "strength" ||
    initialCat === "posture" ||
    initialCat === "mobility"
      ? initialCat
      : "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | Exercise["category"]>(validCat);
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | Exercise["difficulty"]>("all");
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);

  const [, setActivityLogs] = useLocalStorage<ActivityLog[]>(
    ACTIVITY_LOGS_KEY,
    createSeedActivityLogs
  );

  const handleCategoryChange = (cat: "all" | Exercise["category"]) => {
    setSelectedCategory(cat);
    if (cat === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return exercises.filter((ex) => {
      const matchesCat =
        selectedCategory === "all" || ex.category === selectedCategory;
      const matchesDiff =
        selectedDifficulty === "all" || ex.difficulty === selectedDifficulty;
      const matchesQuery =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.description.toLowerCase().includes(q) ||
        ex.equipment.some((eq) => eq.toLowerCase().includes(q));
      return matchesCat && matchesDiff && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const handleLogExercise = (exercise: Exercise) => {
    const newEntry: ActivityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      exerciseId: exercise.id,
      date: formatLocalDate(new Date()),
      durationMinutes: exercise.durationMinutes,
    };
    setActivityLogs((prev) => [...prev, newEntry]);
  };

  const resetFilters = () => {
    setSearchQuery("");
    handleCategoryChange("all");
    setSelectedDifficulty("all");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-2 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#20333D]">
          Bibliothèque d'exercices adaptés
        </h1>
        <p className="text-lg text-[#4A5D68]">
          Consultez nos 12 mouvements sélectionnés pour préserver votre capital
          osseux. Chaque fiche détaille ses contre-indications avant les
          instructions.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <div className="lg:col-span-5 relative">
            <label htmlFor="exercise-search" className="sr-only">
              Rechercher un exercice ou un matériel
            </label>
            <Search
              className="w-5 h-5 text-[#4A5D68] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="exercise-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un exercice, matériel (ex : chaise, mur)..."
              className="w-full min-h-[48px] pl-11 pr-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] placeholder:text-[#4A5D68] focus:bg-white transition-colors"
            />
          </div>

          {/* Difficulty Filter */}
          <div className="lg:col-span-7 flex flex-wrap items-center gap-2 lg:justify-end">
            <span className="text-sm font-semibold text-[#4A5D68] mr-1">
              Difficulté :
            </span>
            {difficultyOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedDifficulty(opt.value)}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] text-sm sm:text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedDifficulty === opt.value
                    ? "bg-[#20333D] text-white"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EBF2EE]">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrer par catégorie"
          >
            {categoryOptions.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => handleCategoryChange(cat.value)}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.value
                    ? "bg-[#239B8B] text-white font-semibold"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC] hover:text-[#145C52]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-sm font-medium text-[#4A5D68] tabular-nums">
            {filteredExercises.length} exercice
            {filteredExercises.length > 1 ? "s" : ""} affiché
            {filteredExercises.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {filteredExercises.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onSelect={setActiveExercise}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-10 text-center space-y-4">
          <h2 className="text-xl font-semibold text-[#20333D]">
            Aucun exercice ne correspond à vos critères
          </h2>
          <p className="text-base text-[#4A5D68] max-w-md mx-auto">
            Essayez d'élargir votre recherche ou de réinitialiser les filtres de
            catégorie et de niveau.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Réinitialiser les filtres</span>
          </button>
        </div>
      )}

      {/* Detail Modal */}
      <ExerciseModal
        exercise={activeExercise}
        onClose={() => setActiveExercise(null)}
        onLogExercise={handleLogExercise}
      />
    </div>
  );
}
