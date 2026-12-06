import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Clock,
  ShieldCheck,
  Maximize2,
  X,
} from "lucide-react";
import { CATEGORY_LABELS, type Exercise } from "../data/exercises";

interface ExerciseVisualProps {
  title: string;
  durationMinutes: number;
  category?: Exercise["category"];
  imageUrl?: string;
  imageAlt?: string;
  compact?: boolean;
}

export function ExerciseVisual({
  title,
  durationMinutes,
  category,
  imageUrl,
  imageAlt,
  compact = false,
}: ExerciseVisualProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    setElapsedSeconds(0);
    setIsZoomOpen(false);
  }, [title, imageUrl]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isZoomOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isZoomOpen]);

  const formatTimer = (totalSecs: number) => {
    const mins = String(Math.floor(totalSecs / 60)).padStart(2, "0");
    const secs = String(totalSecs % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div className="space-y-3">
      {imageUrl ? (
        <div className="relative rounded-[14px] overflow-hidden border border-[#DDE7E3] bg-[#F8FAF9]">
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            aria-label={`Agrandir l'illustration : ${title}`}
            className="block w-full text-left group cursor-zoom-in"
          >
            <img
              src={imageUrl}
              alt={imageAlt || title}
              className={`w-full object-contain bg-white ${
                compact ? "max-h-[260px]" : "max-h-[340px]"
              }`}
            />
            <span className="absolute top-3 right-3 min-h-[36px] px-3 py-1.5 rounded-[10px] bg-white/95 border border-[#DDE7E3] text-xs font-semibold text-[#20333D] inline-flex items-center gap-1.5 shadow-sm group-hover:bg-[#DFF3EC] transition-colors">
              <Maximize2 className="w-3.5 h-3.5 text-[#239B8B]" aria-hidden="true" />
              <span>Agrandir</span>
            </span>
          </button>
        </div>
      ) : (
        <div
          className="rounded-[14px] border border-[#CBE7DD] p-5 flex items-center justify-between gap-4"
          style={{
            background: "linear-gradient(135deg, #DFF3EC 0%, #F8FAF9 100%)",
          }}
        >
          <div className="space-y-1 min-w-0">
            <p className="text-sm font-semibold text-[#145C52] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
              <span>
                {category ? `${CATEGORY_LABELS[category]} · ` : ""}
                {durationMinutes} min
              </span>
            </p>
            <p className="text-base font-bold text-[#20333D] truncate">
              {title}
            </p>
          </div>
        </div>
      )}

      {/* Guided Practice Timer Strip */}
      <div className="rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#20333D] tabular-nums">
          <Clock className="w-4 h-4 text-[#239B8B] shrink-0" aria-hidden="true" />
          <span>
            Minuteur :{" "}
            {isPlaying || elapsedSeconds > 0
              ? `${formatTimer(elapsedSeconds)} / ${String(durationMinutes).padStart(2, "0")}:00`
              : `${durationMinutes} min`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-[#239B8B] hover:bg-[#1C7F72] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Démarrer</span>
              </>
            )}
          </button>

          {elapsedSeconds > 0 && (
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setElapsedSeconds(0);
              }}
              aria-label="Réinitialiser le minuteur"
              className="min-h-[40px] min-w-[40px] rounded-[10px] bg-white border border-[#DDE7E3] text-[#20333D] hover:bg-[#DFF3EC] flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Lightbox for full-size picture inspection */}
      {isZoomOpen && imageUrl && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#20333D]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Illustration agrandie : ${title}`}
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative bg-white rounded-[16px] border border-[#DDE7E3] p-3 sm:p-4 max-w-5xl w-full max-h-[92vh] flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-2">
              <p className="text-base sm:text-lg font-bold text-[#20333D]">
                {title}
              </p>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Fermer l'image agrandie"
                className="min-w-[44px] min-h-[44px] rounded-[10px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-[#20333D] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto flex-1 rounded-[12px] bg-[#F8FAF9] border border-[#DDE7E3]">
              <img
                src={imageUrl}
                alt={imageAlt || title}
                className="w-full h-auto object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
