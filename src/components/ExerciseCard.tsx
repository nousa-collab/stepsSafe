import { ShieldCheck, ArrowRight } from "lucide-react";
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  type Exercise,
} from "../data/exercises";

interface ExerciseCardProps {
  exercise: Exercise;
  onSelect: (exercise: Exercise) => void;
}

export function ExerciseCard({ exercise, onSelect }: ExerciseCardProps) {
  return (
    <article className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 flex flex-col justify-between gap-5 transition-transform duration-150 hover:-translate-y-0.5">
      <div className="space-y-3">
        {/* Clean unboxed metadata with typographic separators */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A5D68] font-medium tabular-nums">
          <span className="text-[#239B8B] font-semibold">
            {CATEGORY_LABELS[exercise.category]}
          </span>
          <span aria-hidden="true">·</span>
          <span>{exercise.durationMinutes} min</span>
          <span aria-hidden="true">·</span>
          <span>{DIFFICULTY_LABELS[exercise.difficulty]}</span>
        </div>

        <h3 className="text-xl font-semibold text-[#20333D] leading-snug">
          {exercise.title}
        </h3>

        <p className="text-base text-[#4A5D68] leading-relaxed">
          {exercise.description}
        </p>

        <p className="text-sm text-[#4A5D68]">
          <span className="font-medium text-[#20333D]">Matériel : </span>
          {exercise.equipment.length > 0
            ? exercise.equipment.join(", ")
            : "Aucun matériel requis"}
        </p>
      </div>

      <div className="space-y-4">
        {/* Mandatory highly visible teal safetyNote badge */}
        <div
          className="flex items-start gap-2.5 rounded-[12px] bg-[#DFF3EC] border border-[#B5E2D4] px-4 py-3 text-[#145C52]"
          role="note"
          aria-label="Consigne de sécurité"
        >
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
          onClick={() => onSelect(exercise)}
          className="w-full min-h-[48px] px-5 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>Voir les consignes</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
