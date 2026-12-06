import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  CheckCircle2,
  Flame,
  Clock,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { DashboardLayout } from "../components/DashboardLayout";
import {
  exercises,
  CATEGORY_LABELS,
  type Exercise,
} from "../data/exercises";
import { illustratedExercises } from "../data/illustratedExercises";
import {
  useLocalStorage,
  ACTIVITY_LOGS_KEY,
  createSeedActivityLogs,
  formatLocalDate,
  type ActivityLog,
} from "../hooks/useLocalStorage";

function computeStreak(logs: ActivityLog[]): number {
  if (logs.length === 0) return 0;
  const uniqueDates = new Set(logs.map((l) => l.date));
  const today = new Date();
  let streak = 0;

  // Check if today or yesterday starts the streak
  const todayKey = formatLocalDate(today);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayKey = formatLocalDate(yesterday);

  let cursor = new Date(today);
  if (!uniqueDates.has(todayKey)) {
    if (!uniqueDates.has(yesterdayKey)) {
      return 0;
    }
    cursor = yesterday;
  }

  while (uniqueDates.has(formatLocalDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function ProgressPage() {
  const [activityLogs] = useLocalStorage<ActivityLog[]>(
    ACTIVITY_LOGS_KEY,
    createSeedActivityLogs
  );
  const [historyFilter, setHistoryFilter] = useState<
    "all" | Exercise["category"]
  >("all");

  const exerciseMap = useMemo(() => {
    const map = new Map<string, { title: string; category: Exercise["category"] }>();
    exercises.forEach((ex) => map.set(ex.id, ex));
    illustratedExercises.forEach((ex) => map.set(ex.id, ex));
    return map;
  }, []);

  const stats = useMemo(() => {
    const totalSessions = activityLogs.length;
    const totalMinutes = activityLogs.reduce(
      (sum, log) => sum + log.durationMinutes,
      0
    );
    const streak = computeStreak(activityLogs);
    const activeDays = new Set(activityLogs.map((l) => l.date)).size;
    return { totalSessions, totalMinutes, streak, activeDays };
  }, [activityLogs]);

  // Build 14-day series for Recharts Bar & Line charts
  const chartData = useMemo(() => {
    const minutesByDate = new Map<string, number>();
    const sessionsByDate = new Map<string, number>();

    activityLogs.forEach((log) => {
      minutesByDate.set(
        log.date,
        (minutesByDate.get(log.date) || 0) + log.durationMinutes
      );
      sessionsByDate.set(log.date, (sessionsByDate.get(log.date) || 0) + 1);
    });

    const today = new Date();
    const rows: Array<{
      date: string;
      label: string;
      minutes: number;
      sessions: number;
      cumulativeSessions: number;
    }> = [];

    let runningTotal = 0;
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = formatLocalDate(d);
      const dayLabel = d.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
      });
      const mins = minutesByDate.get(iso) || 0;
      const sess = sessionsByDate.get(iso) || 0;
      runningTotal += sess;

      rows.push({
        date: iso,
        label: dayLabel,
        minutes: mins,
        sessions: sess,
        cumulativeSessions: runningTotal,
      });
    }
    return rows;
  }, [activityLogs]);

  const filteredHistory = useMemo(() => {
    return [...activityLogs]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((log) => {
        if (historyFilter === "all") return true;
        const ex = exerciseMap.get(log.exerciseId);
        return ex?.category === historyFilter;
      });
  }, [activityLogs, historyFilter, exerciseMap]);

  return (
    <DashboardLayout
      title="Tableau de bord et progression"
      subtitle="Visualisez votre régularité sur les 14 derniers jours et retrouvez l'historique complet de vos séances."
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-5 space-y-2 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
          <div className="flex items-center justify-between text-[#4A5D68]">
            <span className="text-sm font-semibold">Séances réalisées</span>
            <CheckCircle2 className="w-5 h-5 text-[#239B8B]" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold text-[#20333D] tabular-nums">
            {stats.totalSessions}
          </p>
          <p className="text-sm text-[#4A5D68]">Total enregistré</p>
        </div>

        <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-5 space-y-2 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
          <div className="flex items-center justify-between text-[#4A5D68]">
            <span className="text-sm font-semibold">Série actuelle</span>
            <Flame className="w-5 h-5 text-[#239B8B]" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold text-[#20333D] tabular-nums">
            {stats.streak} j
          </p>
          <p className="text-sm text-[#4A5D68]">Jours consécutifs</p>
        </div>

        <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-5 space-y-2 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
          <div className="flex items-center justify-between text-[#4A5D68]">
            <span className="text-sm font-semibold">Temps cumulé</span>
            <Clock className="w-5 h-5 text-[#239B8B]" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold text-[#20333D] tabular-nums">
            {stats.totalMinutes} min
          </p>
          <p className="text-sm text-[#4A5D68]">Pratique douce</p>
        </div>

        <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-5 space-y-2 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
          <div className="flex items-center justify-between text-[#4A5D68]">
            <span className="text-sm font-semibold">Jours actifs</span>
            <Calendar className="w-5 h-5 text-[#239B8B]" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold text-[#20333D] tabular-nums">
            {stats.activeDays}
          </p>
          <p className="text-sm text-[#4A5D68]">Jours distincts enregistrés</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white rounded-[16px] border border-[#DDE7E3] p-6 space-y-4 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
          <div>
            <h2 className="text-xl font-bold text-[#20333D]">
              Minutes d'exercice par jour (14 jours)
            </h2>
            <p className="text-sm text-[#4A5D68] mt-1">
              Durée quotidienne cumulée de vos mouvements validés.
            </p>
          </div>
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EFEA" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#4A5D68", fontSize: 12 }}
                  axisLine={{ stroke: "#DDE7E3" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#4A5D68", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  unit="m"
                />
                <Tooltip
                  formatter={(value) => [`${value} min`, "Durée"]}
                  labelFormatter={(label) => `Date : ${label}`}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #DDE7E3",
                    backgroundColor: "#FFFFFF",
                    color: "#20333D",
                  }}
                />
                <Bar
                  dataKey="minutes"
                  name="Minutes"
                  fill="#239B8B"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white rounded-[16px] border border-[#DDE7E3] p-6 space-y-4 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
          <div>
            <h2 className="text-xl font-bold text-[#20333D]">
              Progression cumulée des séances (14 jours)
            </h2>
            <p className="text-sm text-[#4A5D68] mt-1">
              Constance de votre pratique sur les deux dernières semaines.
            </p>
          </div>
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EFEA" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#4A5D68", fontSize: 12 }}
                  axisLine={{ stroke: "#DDE7E3" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#4A5D68", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  formatter={(value) => [`${value} séance(s)`, "Cumul"]}
                  labelFormatter={(label) => `Date : ${label}`}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #DDE7E3",
                    backgroundColor: "#FFFFFF",
                    color: "#20333D",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="cumulativeSessions"
                  name="Séances cumulées"
                  stroke="#239B8B"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#20333D", strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#239B8B" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* History Table */}
      <section className="bg-white rounded-[16px] border border-[#DDE7E3] p-6 space-y-5 shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#20333D]">
            Historique des séances
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { value: "all", label: "Toutes" },
                { value: "balance", label: CATEGORY_LABELS.balance },
                { value: "strength", label: CATEGORY_LABELS.strength },
                { value: "posture", label: CATEGORY_LABELS.posture },
                { value: "mobility", label: CATEGORY_LABELS.mobility },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setHistoryFilter(opt.value)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-[10px] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  historyFilter === opt.value
                    ? "bg-[#239B8B] text-white font-semibold"
                    : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {filteredHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DDE7E3] text-sm font-semibold text-[#4A5D68]">
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 pr-4">Exercice</th>
                  <th className="py-3 pr-4">Catégorie</th>
                  <th className="py-3 text-right">Durée</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF2EE] text-base">
                {filteredHistory.map((log) => {
                  const ex = exerciseMap.get(log.exerciseId);
                  return (
                    <tr key={log.id} className="hover:bg-[#F8FAF9]">
                      <td className="py-3.5 pr-4 text-[#4A5D68] tabular-nums whitespace-nowrap">
                        {new Date(`${log.date}T12:00:00`).toLocaleDateString(
                          "fr-FR",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </td>
                      <td className="py-3.5 pr-4 font-medium text-[#20333D]">
                        {ex ? ex.title : log.exerciseId}
                      </td>
                      <td className="py-3.5 pr-4 text-[#239B8B] font-medium whitespace-nowrap">
                        {ex ? CATEGORY_LABELS[ex.category] : "—"}
                      </td>
                      <td className="py-3.5 text-right font-semibold text-[#20333D] tabular-nums whitespace-nowrap">
                        {log.durationMinutes} min
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-10 text-center space-y-4">
            <p className="text-base text-[#4A5D68]">
              Aucune séance enregistrée pour cette sélection.
            </p>
            <Link
              to="/program"
              className="min-h-[48px] px-5 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Aller à mon programme</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
