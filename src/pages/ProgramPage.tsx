import { useMemo, useState } from "react";
import { CheckCircle2, ShieldCheck, Info, CalendarCheck2 } from "lucide-react";
import { DashboardLayout } from "../components/DashboardLayout";
import { ExerciseModal } from "../components/ExerciseModal";
import {
  exercises,
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  type Exercise,
} from "../data/exercises";
import { weeklyProgram } from "../data/programSchedule";
import {
  useLocalStorage,
  ACTIVITY_LOGS_KEY,
  createSeedActivityLogs,
  formatLocalDate,
  type ActivityLog,
} from "../hooks/useLocalStorage";

export function ProgramPage() {
  const [activityLogs, setActivityLogs] = useLocalStorage<ActivityLog[]>(
    ACTIVITY_LOGS_KEY,
    createSeedActivityLogs
  );
  const [selectedDayFilter, setSelectedDayFilter] = useState<number | "all">("all");
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);
  const [recentBanner, setRecentBanner] = useState<string>("");

  const todayStr = formatLocalDate(new Date());
  // JS getDay(): 0=Sun..6=Sat -> map to 0=Mon..6=Sun
  const jsDay = new Date().getDay();
  const currentDayIndex = jsDay === 0 ? 6 : jsDay - 1;

  const exerciseMap = useMemo(() => {
    const map = new Map<string, Exercise>();
    exercises.forEach((ex) => map.set(ex.id, ex));
    return map;
  }, []);

  const todayCompletedCounts = useMemo(() => {
    const counts = new Map<string, number>();
    activityLogs.forEach((log) => {
      if (log.date === todayStr) {
        counts.set(log.exerciseId, (counts.get(log.exerciseId) || 0) + 1);
      }
    });
    return counts;
  }, [activityLogs, todayStr]);

  const handleMarkAsDone = (exercise: Exercise) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      exerciseId: exercise.id,
      date: todayStr,
      durationMinutes: exercise.durationMinutes,
    };
    setActivityLogs((prev) => [...prev, newLog]);
    setRecentBanner(
      `« ${exercise.title} » enregistré dans votre suivi (${exercise.durationMinutes} min).`
    );
  };

  const visibleDays = useMemo(() => {
    if (selectedDayFilter === "all") return weeklyProgram;
    return weeklyProgram.filter((d) => d.dayIndex === selectedDayFilter);
  }, [selectedDayFilter]);

  return (
    <DashboardLayout
      title="Mon programme hebdomadaire"
      subtitle="Votre planning du lundi au dimanche, conçu pour équilibrer mobilité, posture, force douce et stabilité."
    >
      {/* Confirmation Banner */}
      {recentBanner && (
        <div
          role="status"
          className="rounded-[14px] bg-[#DFF3EC] border border-[#B5E2D4] px-5 py-4 flex items-center justify-between gap-4 text-[#145C52]"
        >
          <div className="flex items-center gap-3">
            <CalendarCheck2 className="w-5 h-5 shrink-0 text-[#239B8B]" aria-hidden="true" />
            <p className="text-base font-medium">{recentBanner}</p>
          </div>
          <button
            type="button"
            onClick={() => setRecentBanner("")}
            className="text-sm font-semibold underline cursor-pointer shrink-0"
          >
            Masquer
          </button>
        </div>
      )}

      {/* Day Filter Tabs */}
      <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-4 sm:p-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedDayFilter("all")}
          className={`min-h-[44px] px-4 py-2 rounded-[10px] text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
            selectedDayFilter === "all"
              ? "bg-[#239B8B] text-white font-semibold"
              : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
          }`}
        >
          Toute la semaine
        </button>

        {weeklyProgram.map((day) => {
          const isToday = day.dayIndex === currentDayIndex;
          const isSelected = selectedDayFilter === day.dayIndex;
          return (
            <button
              key={day.dayIndex}
              type="button"
              onClick={() => setSelectedDayFilter(day.dayIndex)}
              className={`min-h-[44px] px-4 py-2 rounded-[10px] text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#239B8B] text-white font-semibold"
                  : isToday
                  ? "bg-[#DFF3EC] text-[#145C52] border border-[#B5E2D4] font-semibold"
                  : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
              }`}
            >
              {day.shortName}
              {isToday ? " · Aujourd'hui" : ""}
            </button>
          );
        })}
      </div>

      {/* Mon - Sun Schedule Cards */}
      <div className="space-y-6">
        {visibleDays.map((day) => {
          const dayExercises = day.exerciseIds
            .map((id) => exerciseMap.get(id))
            .filter((ex): ex is Exercise => Boolean(ex));
          const totalMinutes = dayExercises.reduce(
            (sum, ex) => sum + ex.durationMinutes,
            0
          );
          const isToday = day.dayIndex === currentDayIndex;

          return (
            <section
              key={day.dayIndex}
              aria-label={`Programme de ${day.dayName}`}
              className={`bg-white rounded-[16px] border p-6 space-y-5 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] ${
                isToday ? "border-[#239B8B]" : "border-[#DDE7E3]"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EBF2EE]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#239B8B]">
                    <span>{day.dayName}</span>
                    {isToday && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#145C52]">Séance du jour</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4A5D68] tabular-nums">
                      {totalMinutes} min au total
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#20333D] mt-1">
                    {day.focus}
                  </h2>
                  <p className="text-base text-[#4A5D68] mt-1">
                    {day.guidance}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {dayExercises.map((exercise) => {
                  const doneCount = todayCompletedCounts.get(exercise.id) || 0;
                  return (
                    <div
                      key={`${day.dayIndex}-${exercise.id}`}
                      className="rounded-[14px] border border-[#DDE7E3] bg-[#F8FAF9] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4"
                    >
                      <div className="space-y-2.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A5D68] font-medium tabular-nums">
                          <span className="text-[#239B8B] font-semibold">
                            {CATEGORY_LABELS[exercise.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{exercise.durationMinutes} min</span>
                          <span aria-hidden="true">·</span>
                          <span>{DIFFICULTY_LABELS[exercise.difficulty]}</span>
                        </div>

                        <h3 className="text-lg font-semibold text-[#20333D]">
                          {exercise.title}
                        </h3>

                        <div className="inline-flex items-start gap-2 rounded-[10px] bg-[#DFF3EC] border border-[#B5E2D4] px-3 py-2 text-[#145C52]">
                          <ShieldCheck
                            className="w-4 h-4 shrink-0 mt-0.5 text-[#239B8B]"
                            aria-hidden="true"
                          />
                          <p className="text-sm font-semibold leading-snug">
                            {exercise.safetyNote}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveExercise(exercise)}
                          className="min-h-[48px] px-4 py-2.5 rounded-[12px] bg-white border border-[#DDE7E3] hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
                        >
                          <Info className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
                          <span>Consignes</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleMarkAsDone(exercise)}
                          className={`min-h-[48px] px-5 py-2.5 rounded-[12px] font-semibold text-base inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                            doneCount > 0
                              ? "bg-[#DFF3EC] text-[#145C52] border border-[#239B8B] hover:bg-[#CBE7DD]"
                              : "bg-[#239B8B] hover:bg-[#1C7F72] text-white"
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>
                            {doneCount > 0
                              ? `Fait aujourd'hui (${doneCount})`
                              : "Marquer comme fait"}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <ExerciseModal
        exercise={activeExercise}
        onClose={() => setActiveExercise(null)}
        onLogExercise={handleMarkAsDone}
      />
    </DashboardLayout>
  );
}
