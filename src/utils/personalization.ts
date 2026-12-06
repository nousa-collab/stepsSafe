import type { Exercise } from "../data/exercises";
import {
  AGE_GROUP_LABELS,
  type AgeGroup,
  type IllustratedExercise,
} from "../data/illustratedExercises";

export type SexOption = "femme" | "homme" | "autre";
export type DifficultyPreference = "beginner" | "intermediate" | "advanced";

export interface UserPersonalization {
  firstName: string;
  lastName: string;
  age: number;
  sex: SexOption;
  difficulty: DifficultyPreference;
  isCompleted: boolean;
}

export const PERSONALIZATION_KEY = "safestep_personalization";

export const defaultPersonalization: UserPersonalization = {
  firstName: "",
  lastName: "",
  age: 28,
  sex: "femme",
  difficulty: "beginner",
  isCompleted: false,
};

export const SEX_LABELS: Record<SexOption, string> = {
  femme: "Femme",
  homme: "Homme",
  autre: "Autre",
};

export const PREFERENCE_DIFFICULTY_LABELS: Record<DifficultyPreference, string> = {
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  advanced: "Avancé",
};

export function getAgeGroupFromAge(age: number): AgeGroup {
  return age < 35 ? "under35" : "over35";
}

export interface PersonalizedIllustratedItem {
  exercise: IllustratedExercise;
  matchReason: string;
}

export interface PersonalizationVisualResult {
  ageGroup: AgeGroup;
  recommended: PersonalizedIllustratedItem[];
  guidanceNote: string;
}

export function getPersonalizedIllustrations(
  profile: UserPersonalization,
  allIllustrations: IllustratedExercise[]
): PersonalizationVisualResult {
  const ageGroup = getAgeGroupFromAge(profile.age);

  // Filter strictly by age group (<35 or >=35) and matching sex (or both if "autre")
  const matchingItems = allIllustrations.filter((item) => {
    if (item.ageGroup !== ageGroup) return false;
    if (profile.sex === "autre") return true;
    return item.targetSex === profile.sex;
  });

  // Sort by difficulty relevance so the user's chosen difficulty appears first
  const scored = matchingItems.map((item) => {
    let score = 0;
    let matchReason = `${SEX_LABELS[item.targetSex]} · ${AGE_GROUP_LABELS[ageGroup]}`;

    if (profile.difficulty === item.difficulty) {
      score += 40;
      matchReason = `Adapté à votre niveau (${PREFERENCE_DIFFICULTY_LABELS[profile.difficulty]})`;
    } else if (
      profile.difficulty === "advanced" &&
      item.difficulty === "intermediate"
    ) {
      score += 35;
      matchReason = "Intensité maximale sécurisée (Intermédiaire)";
    } else {
      score += 15;
      matchReason = `Complément adapté · ${SEX_LABELS[item.targetSex]}`;
    }

    return { exercise: item, score, matchReason };
  });

  scored.sort((a, b) => b.score - a.score);

  const ageNote =
    ageGroup === "over35"
      ? "Priorité aux appuis stables, au soutien rachidien et au renforcement osseux sécurisé (35 ans et plus)."
      : "Sélection axée sur la stimulation osseuse préventive, la posture et le contrôle articulaire (moins de 35 ans).";

  return {
    ageGroup,
    recommended: scored.map(({ exercise, matchReason }) => ({
      exercise,
      matchReason,
    })),
    guidanceNote: `Sélection pour ${profile.firstName} (${profile.age} ans · ${AGE_GROUP_LABELS[ageGroup]} · ${SEX_LABELS[profile.sex]} · ${PREFERENCE_DIFFICULTY_LABELS[profile.difficulty]}). ${ageNote}`,
  };
}

export interface PersonalizedExercise {
  exercise: Exercise;
  matchReason: string;
}

export interface PersonalizationResult {
  recommended: PersonalizedExercise[];
  guidanceNote: string;
}

export function getPersonalizedVideos(
  profile: UserPersonalization,
  allExercises: Exercise[]
): PersonalizationResult {
  const { age, sex, difficulty } = profile;

  const scored = allExercises
    .filter((ex) => {
      if (difficulty === "beginner") {
        return ex.difficulty === "beginner";
      }
      return true;
    })
    .map((ex) => {
      let score = 0;
      const reasons: string[] = [];

      if (difficulty === "beginner" && ex.difficulty === "beginner") {
        score += 40;
        reasons.push("Niveau débutant sécurisé");
      } else if (difficulty === "intermediate") {
        if (ex.difficulty === "intermediate") {
          score += 50;
          reasons.push("Adapté au niveau intermédiaire");
        } else {
          score += 15;
          reasons.push("Complément postural doux");
        }
      } else if (difficulty === "advanced") {
        if (ex.difficulty === "intermediate") {
          score += 48;
          reasons.push("Intensité maximale sécurisée");
        } else if (ex.category === "strength" || ex.category === "posture") {
          score += 24;
          reasons.push("Renforcement de soutien");
        } else {
          score += 8;
        }
      }

      if (age >= 35) {
        score += 12;
      }
      if (sex === "femme" && (ex.category === "posture" || ex.category === "balance")) {
        score += 10;
      }
      if (sex === "homme" && ex.category === "strength") {
        score += 10;
      }

      return {
        exercise: ex,
        score,
        matchReason: reasons[0] || "Exercice validé",
      };
    });

  scored.sort((a, b) => b.score - a.score);

  return {
    recommended: scored.slice(0, 6).map(({ exercise, matchReason }) => ({
      exercise,
      matchReason,
    })),
    guidanceNote: `Exercices adaptés pour ${profile.firstName} (${age} ans · ${SEX_LABELS[sex]}).`,
  };
}
