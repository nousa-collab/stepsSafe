export interface DayProgram {
  dayIndex: number; // 0 = Lundi ... 6 = Dimanche
  dayName: string;
  shortName: string;
  focus: string;
  guidance: string;
  exerciseIds: string[];
}

export const weeklyProgram: DayProgram[] = [
  {
    dayIndex: 0,
    dayName: "Lundi",
    shortName: "Lun",
    focus: "Équilibre & Posture",
    guidance: "Séance d'ouverture douce pour activer les appuis et l'alignement vertébral.",
    exerciseIds: ["bal-001", "pos-001", "mob-001"],
  },
  {
    dayIndex: 1,
    dayName: "Mardi",
    shortName: "Mar",
    focus: "Renforcement doux",
    guidance: "Stimulation musculaire des membres inférieurs et du haut du dos sans impact.",
    exerciseIds: ["str-001", "pos-002", "mob-002"],
  },
  {
    dayIndex: 2,
    dayName: "Mercredi",
    shortName: "Mer",
    focus: "Mobilité & Récupération active",
    guidance: "Préservation de l'amplitude articulaire et respiration calme.",
    exerciseIds: ["mob-001", "mob-002", "pos-003"],
  },
  {
    dayIndex: 3,
    dayName: "Jeudi",
    shortName: "Jeu",
    focus: "Équilibre unipodal & Force",
    guidance: "Travail ciblé avec appui stable pour sécuriser la marche quotidienne.",
    exerciseIds: ["bal-002", "str-002", "pos-001"],
  },
  {
    dayIndex: 4,
    dayName: "Vendredi",
    shortName: "Ven",
    focus: "Soutien rachidien",
    guidance: "Renforcement contrôlé des extenseurs du dos et coordination des appuis.",
    exerciseIds: ["str-003", "pos-002", "bal-003"],
  },
  {
    dayIndex: 5,
    dayName: "Samedi",
    shortName: "Sam",
    focus: "Marche contrôlée & Mobilité",
    guidance: "Entretien de la coordination talon-orteils et rotation minime du buste.",
    exerciseIds: ["bal-003", "mob-003", "pos-003"],
  },
  {
    dayIndex: 6,
    dayName: "Dimanche",
    shortName: "Dim",
    focus: "Détente posturale",
    guidance: "Journée allégée axée sur la posture sans effort ni contrainte.",
    exerciseIds: ["pos-001", "mob-001"],
  },
];
