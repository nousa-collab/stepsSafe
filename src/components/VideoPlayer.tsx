import { useEffect, useState, type FormEvent } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Clock,
  ShieldCheck,
  Link2,
  Trash2,
  Check,
  X,
} from "lucide-react";
import { CATEGORY_LABELS, type Exercise } from "../data/exercises";
import {
  extractYouTubeId,
  useExerciseVideos,
} from "../hooks/useExerciseVideos";

interface VideoPlayerProps {
  exerciseId?: string;
  videoUrl?: string;
  title: string;
  durationMinutes: number;
  category?: Exercise["category"];
  compact?: boolean;
}

export function VideoPlayer({
  exerciseId,
  videoUrl,
  title,
  durationMinutes,
  category,
  compact = false,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isEditingLink, setIsEditingLink] = useState(false);
  const [linkInput, setLinkInput] = useState("");
  const [linkError, setLinkError] = useState("");

  const { getVideoUrl, setExerciseVideo, removeExerciseVideo } =
    useExerciseVideos();

  const resolvedUrl = getVideoUrl(exerciseId, videoUrl);
  const youtubeId = extractYouTubeId(resolvedUrl);

  useEffect(() => {
    setIsEditingLink(false);
    setLinkError("");
    setIsPlaying(false);
    setElapsedSeconds(0);
  }, [exerciseId]);

  useEffect(() => {
    if (!isPlaying || youtubeId) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, youtubeId]);

  const formatTimer = (totalSecs: number) => {
    const mins = String(Math.floor(totalSecs / 60)).padStart(2, "0");
    const secs = String(totalSecs % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const openEditor = () => {
    setLinkInput(youtubeId ? resolvedUrl : "");
    setLinkError("");
    setIsEditingLink(true);
  };

  const handleSaveLink = (e: FormEvent) => {
    e.preventDefault();
    if (!exerciseId) return;

    const id = extractYouTubeId(linkInput);
    if (!id) {
      const isChannelUrl = /youtube\.com\/(@|channel\/|c\/)/i.test(linkInput);
      setLinkError(
        isChannelUrl
          ? "Ce lien mène à une chaîne YouTube complète et non à une vidéo. Ouvrez une vidéo précise de la chaîne et copiez son lien (ex. https://www.youtube.com/watch?v=... ou https://youtu.be/...)."
          : "Lien YouTube invalide. Exemple accepté : https://www.youtube.com/watch?v=... ou https://youtu.be/..."
      );
      return;
    }

    setExerciseVideo(exerciseId, linkInput.trim());
    setIsEditingLink(false);
    setLinkError("");
  };

  const handleRemoveLink = () => {
    if (!exerciseId) return;
    removeExerciseVideo(exerciseId);
    setLinkInput("");
    setLinkError("");
    setIsEditingLink(false);
  };

  return (
    <div className="space-y-3">
      {youtubeId ? (
        <div className="relative w-full aspect-video rounded-[14px] overflow-hidden border border-[#CBE7DD] bg-[#20333D]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
            title={`Vidéo de démonstration : ${title}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          className="relative w-full aspect-video rounded-[14px] overflow-hidden border border-[#CBE7DD] flex flex-col justify-between p-5 sm:p-6"
          style={{
            background: "linear-gradient(135deg, #DFF3EC 0%, #F8FAF9 100%)",
          }}
        >
          {/* Top metadata line */}
          <div className="flex items-center justify-between gap-3 text-sm text-[#145C52] font-medium">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck
                className="w-4 h-4 shrink-0 text-[#239B8B]"
                aria-hidden="true"
              />
              <span className="truncate">
                {category ? `${CATEGORY_LABELS[category]} · ` : ""}
                {durationMinutes} min
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums shrink-0 text-[#20333D]">
              <Clock className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
              {isPlaying || elapsedSeconds > 0
                ? `${formatTimer(elapsedSeconds)} / ${String(durationMinutes).padStart(2, "0")}:00`
                : `${durationMinutes} min`}
            </span>
          </div>

          {/* Center play trigger + title */}
          <div className="flex flex-col items-center text-center my-auto py-2 px-2">
            <div className="flex items-center gap-3 mb-3">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={
                  isPlaying
                    ? `Mettre en pause le minuteur de démonstration pour ${title}`
                    : `Lancer le minuteur guidé pour ${title}`
                }
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#239B8B] hover:bg-[#1C7F72] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(35,155,139,0.28)] transition-transform duration-150 active:scale-95 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
                ) : (
                  <Play
                    className="w-6 h-6 sm:w-7 sm:h-7 ml-0.5"
                    aria-hidden="true"
                  />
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
                  className="w-12 h-12 rounded-full bg-white border border-[#CBE7DD] text-[#20333D] hover:bg-[#F8FAF9] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>

            <h3
              className={`font-semibold text-[#20333D] leading-snug max-w-md ${
                compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
              }`}
            >
              {title}
            </h3>
          </div>

          {/* Bottom notice */}
          <div className="text-center">
            <p className="text-xs sm:text-sm font-medium text-[#145C52] leading-snug">
              Vidéo de démonstration bientôt disponible — validée par un
              professionnel de santé
            </p>
          </div>
        </div>
      )}

      {/* YouTube URL management controls */}
      {exerciseId && !isEditingLink && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={openEditor}
            className="min-h-[40px] px-3.5 py-2 rounded-[10px] border border-[#DDE7E3] bg-[#F8FAF9] hover:bg-[#DFF3EC] text-sm font-semibold text-[#145C52] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Link2 className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
            <span>
              {youtubeId
                ? "Modifier le lien YouTube"
                : "Ajouter un lien YouTube"}
            </span>
          </button>

          {youtubeId && (
            <button
              type="button"
              onClick={handleRemoveLink}
              className="min-h-[40px] px-3.5 py-2 rounded-[10px] border border-[#FECACA] bg-[#FEE2E2]/60 hover:bg-[#FEE2E2] text-sm font-semibold text-[#991B1B] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Retirer la vidéo</span>
            </button>
          )}
        </div>
      )}

      {exerciseId && isEditingLink && (
        <form
          onSubmit={handleSaveLink}
          className="rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] p-4 space-y-3"
        >
          <label
            htmlFor={`yt-input-${exerciseId}`}
            className="block text-sm font-semibold text-[#20333D]"
          >
            Lien YouTube de démonstration
          </label>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id={`yt-input-${exerciseId}`}
              type="url"
              value={linkInput}
              onChange={(e) => {
                setLinkInput(e.target.value);
                if (linkError) setLinkError("");
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="flex-1 min-h-[44px] px-3.5 rounded-[10px] border border-[#DDE7E3] bg-white text-base text-[#20333D]"
            />

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="min-h-[44px] px-4 py-2 rounded-[10px] bg-[#239B8B] hover:bg-[#1C7F72] text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Enregistrer</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsEditingLink(false);
                  setLinkError("");
                }}
                aria-label="Annuler l'ajout du lien YouTube"
                className="min-h-[44px] px-3 py-2 rounded-[10px] border border-[#DDE7E3] bg-white hover:bg-[#F8FAF9] text-[#20333D] text-sm font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Annuler</span>
              </button>
            </div>
          </div>

          {linkError && (
            <p role="alert" className="text-sm font-medium text-[#991B1B]">
              {linkError}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
