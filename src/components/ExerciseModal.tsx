import { useEffect, useState } from "react";
import {
  X,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  ListOrdered,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  type Exercise,
} from "../data/exercises";
import type { IllustratedExercise } from "../data/illustratedExercises";
import { ExerciseVisual } from "./ExerciseVisual";

export type ModalExerciseItem = Exercise | IllustratedExercise;

interface ExerciseModalProps<T extends ModalExerciseItem = ModalExerciseItem> {
  exercise: T | null;
  onClose: () => void;
  onLogExercise?: (exercise: T) => void;
}

export function ExerciseModal<T extends ModalExerciseItem>({
  exercise,
  onClose,
  onLogExercise,
}: ExerciseModalProps<T>) {
  const [loggedJustNow, setLoggedJustNow] = useState(false);

  useEffect(() => {
    setLoggedJustNow(false);
  }, [exercise?.id]);

  useEffect(() => {
    if (!exercise) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [exercise, onClose]);

  if (!exercise) return null;

  const isIllustrated = "imageUrl" in exercise;
  const isApproved = "approvedByProfessional" in exercise ? exercise.approvedByProfessional : true;

  const handleLog = () => {
    if (onLogExercise) {
      onLogExercise(exercise);
      setLoggedJustNow(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#20333D]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exercise-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[16px] border border-[#DDE7E3] shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A5D68] font-medium tabular-nums">
              <span className="text-[#239B8B] font-semibold">
                {CATEGORY_LABELS[exercise.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{exercise.durationMinutes} min</span>
              <span aria-hidden="true">·</span>
              <span>{DIFFICULTY_LABELS[exercise.difficulty]}</span>
              {isApproved && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#145C52] font-semibold">
                    Validé par un professionnel de santé
                  </span>
                </>
              )}
            </div>
            <h2
              id="exercise-modal-title"
              className="text-2xl sm:text-3xl font-bold text-[#20333D] leading-tight"
            >
              {exercise.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche d'exercice"
            className="min-w-[48px] min-h-[48px] rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-[#20333D] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Illustrated visual & guided practice timer */}
        <ExerciseVisual
          title={exercise.title}
          durationMinutes={exercise.durationMinutes}
          category={exercise.category}
          imageUrl={isIllustrated ? exercise.imageUrl : undefined}
          imageAlt={isIllustrated ? exercise.imageAlt : undefined}
          compact
        />

        {/* Teal safety note */}
        <div className="flex items-start gap-3 rounded-[12px] bg-[#DFF3EC] border border-[#B5E2D4] px-4 py-3.5 text-[#145C52]">
          <ShieldCheck
            className="w-5 h-5 shrink-0 mt-0.5 text-[#239B8B]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-bold">Règle de sécurité essentielle</p>
            <p className="text-base font-medium mt-0.5">{exercise.safetyNote}</p>
          </div>
        </div>

        {/* CRITICAL: Contraindications in Soft Red warning box BEFORE instructions */}
        <div
          className="rounded-[12px] bg-[#FEE2E2] border border-[#FECACA] p-5 text-[#991B1B]"
          role="alert"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#991B1B]">
              Contre-indications et précautions
            </h3>
          </div>
          <ul className="list-disc pl-6 space-y-1.5 text-base font-medium">
            {exercise.contraindications.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Equipment */}
        <div className="text-base text-[#20333D]">
          <span className="font-semibold">Matériel nécessaire : </span>
          <span className="text-[#4A5D68]">
            {exercise.equipment.length > 0
              ? exercise.equipment.join(", ")
              : "Aucun matériel requis"}
          </span>
        </div>

        {/* Instructions */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center gap-2 text-[#20333D]">
            <ListOrdered className="w-5 h-5 text-[#239B8B]" aria-hidden="true" />
            <h3 className="text-xl font-semibold">Instructions étape par étape</h3>
          </div>
          <ol className="space-y-3">
            {exercise.instructions.map((step, index) => (
              <li
                key={index}
                className="flex items-start gap-3.5 bg-[#F8FAF9] rounded-[12px] border border-[#E6EFEA] p-4"
              >
                <span className="w-7 h-7 rounded-full bg-[#239B8B] text-white text-sm font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {index + 1}
                </span>
                <span className="text-base text-[#20333D] leading-relaxed">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-[#DDE7E3]">
          {onLogExercise && (
            <button
              type="button"
              onClick={handleLog}
              disabled={loggedJustNow}
              className={`min-h-[48px] px-6 py-3 rounded-[12px] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                loggedJustNow
                  ? "bg-[#DFF3EC] text-[#145C52] border border-[#B5E2D4]"
                  : "bg-[#239B8B] hover:bg-[#1C7F72] text-white"
              }`}
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>
                {loggedJustNow
                  ? "Séance enregistrée aujourd'hui"
                  : "Marquer comme fait"}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-6 py-3 rounded-[12px] border border-[#DDE7E3] bg-white hover:bg-[#F8FAF9] text-[#20333D] font-semibold text-base transition-colors whitespace-nowrap cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
