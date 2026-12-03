import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

export const EXERCISE_VIDEOS_KEY = "safestep_exercise_videos";

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extracts and strictly validates an 11-character YouTube video ID
 * from standard watch, share (youtu.be), shorts, or embed URLs.
 */
export function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(normalized);
    const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();

    let candidate: string | null = null;

    if (hostname === "youtu.be") {
      candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        candidate = parsed.searchParams.get("v");
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/") ||
        parsed.pathname.startsWith("/live/")
      ) {
        candidate = parsed.pathname.split("/").filter(Boolean)[1] ?? null;
      }
    }

    if (candidate && YOUTUBE_ID_REGEX.test(candidate)) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

export function useExerciseVideos() {
  const [videoMap, setVideoMap] = useLocalStorage<Record<string, string>>(
    EXERCISE_VIDEOS_KEY,
    {}
  );

  const getVideoUrl = useCallback(
    (exerciseId: string | undefined, defaultUrl?: string) => {
      if (exerciseId && videoMap[exerciseId]) {
        return videoMap[exerciseId];
      }
      return defaultUrl || "";
    },
    [videoMap]
  );

  const setExerciseVideo = useCallback(
    (exerciseId: string, url: string) => {
      setVideoMap((prev) => ({
        ...prev,
        [exerciseId]: url.trim(),
      }));
    },
    [setVideoMap]
  );

  const removeExerciseVideo = useCallback(
    (exerciseId: string) => {
      setVideoMap((prev) => {
        const next = { ...prev };
        delete next[exerciseId];
        return next;
      });
    },
    [setVideoMap]
  );

  return {
    videoMap,
    getVideoUrl,
    setExerciseVideo,
    removeExerciseVideo,
  };
}
