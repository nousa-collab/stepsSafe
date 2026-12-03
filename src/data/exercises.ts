export interface Exercise {
  id: string;
  title: string;
  category: "balance" | "strength" | "posture" | "mobility";
  description: string;
  videoUrl: string; // Use "/videos/placeholder.mp4"
  durationMinutes: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  equipment: string[];
  instructions: string[];
  contraindications: string[];
  approvedByProfessional: boolean;
  safetyNote: string;
}

export const exercises: Exercise[] = [
  // 1. BALANCE
  {
    id: "bal-001",
    title: "Transfert de poids debout avec appui",
    category: "balance",
    description: "Transférer doucement le poids d'un pied à l'autre avec appui.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 8,
    difficulty: "beginner",
    equipment: ["Chaise stable"],
    instructions: [
      "Tenez-vous derrière une chaise, mains sur le dossier.",
      "Transférez lentement le poids sur le pied droit.",
      "Revenez au centre, puis sur le pied gauche.",
      "Continuez 2 minutes."
    ],
    contraindications: [
      "Éviter si douleur importante aux hanches.",
      "Nécessite un appui stable.",
      "Arrêter en cas de vertige."
    ],
    approvedByProfessional: true,
    safetyNote: "Gardez toujours les mains sur un appui. Arrêtez en cas de vertige."
  },
  {
    id: "bal-002",
    title: "Position sur un pied avec appui",
    category: "balance",
    description: "Renforce l'équilibre unipodal.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 6,
    difficulty: "intermediate",
    equipment: ["Chaise stable"],
    instructions: [
      "Mains sur le dossier.",
      "Levez le pied droit de quelques centimètres.",
      "Maintenez 5 secondes.",
      "Répétez 5 fois de chaque côté."
    ],
    contraindications: [
      "Éviter si antécédent de chute récente.",
      "Ne pas fermer les yeux."
    ],
    approvedByProfessional: true,
    safetyNote: "Appui obligatoire. Ne jamais fermer les yeux."
  },
  {
    id: "bal-003",
    title: "Marche en ligne droite avec appui",
    category: "balance",
    description: "Marche contrôlée talon-orteils.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 10,
    difficulty: "intermediate",
    equipment: ["Couloir dégagé", "Mur"],
    instructions: [
      "Avancez en posant le talon devant les orteils.",
      "Effleurez le mur si nécessaire.",
      "Parcourez 5 mètres, faites demi-tour."
    ],
    contraindications: [
      "Éviter si troubles de l'équilibre sévères.",
      "Sol glissant."
    ],
    approvedByProfessional: true,
    safetyNote: "Sol dégagé obligatoire. Regard devant."
  },

  // 2. STRENGTH
  {
    id: "str-001",
    title: "Extension des genoux assis",
    category: "strength",
    description: "Renforcement des quadriceps assis.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 10,
    difficulty: "beginner",
    equipment: ["Chaise"],
    instructions: [
      "Asseyez-vous droit.",
      "Tendez la jambe sans verrouiller le genou.",
      "Maintenez 3 secondes.",
      "10 répétitions par jambe."
    ],
    contraindications: [
      "Douleur aiguë au genou.",
      "Ne pas verrouiller le genou."
    ],
    approvedByProfessional: true,
    safetyNote: "Mouvement lent et contrôlé."
  },
  {
    id: "str-002",
    title: "Flexion biceps avec élastique",
    category: "strength",
    description: "Renforcement des bras avec élastique.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 12,
    difficulty: "beginner",
    equipment: ["Élastique léger"],
    instructions: [
      "Élastique sous les pieds.",
      "Fléchissez les coudes vers les épaules.",
      "Maintenez 2 secondes.",
      "10 répétitions."
    ],
    contraindications: [
      "Douleur au coude.",
      "Résistance légère uniquement."
    ],
    approvedByProfessional: true,
    safetyNote: "Résistance légère. Pas d'à-coups."
  },
  {
    id: "str-003",
    title: "Extension du dos assis",
    category: "strength",
    description: "Renforcement des extenseurs du rachis.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 8,
    difficulty: "intermediate",
    equipment: ["Élastique"],
    instructions: [
      "Élastique derrière le dos.",
      "Redressez très légèrement le buste vers l'arrière.",
      "Maintenez 3 secondes.",
      "Mouvement minime."
    ],
    contraindications: [
      "Douleur vertébrale aiguë.",
      "Pas d'extension forcée."
    ],
    approvedByProfessional: true,
    safetyNote: "Extension minime. Pas de cambrure."
  },

  // 3. POSTURE
  {
    id: "pos-001",
    title: "Redressement postural assis",
    category: "posture",
    description: "Correction de la posture assise.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 5,
    difficulty: "beginner",
    equipment: ["Chaise"],
    instructions: [
      "Asseyez-vous au bord de la chaise.",
      "Grandissez la colonne vers le haut.",
      "Maintenez 10 secondes.",
      "Répétez 5 fois."
    ],
    contraindications: ["Ne pas forcer."],
    approvedByProfessional: true,
    safetyNote: "Mouvement doux. Respirez normalement."
  },
  {
    id: "pos-002",
    title: "Rétraction douce des omoplates",
    category: "posture",
    description: "Renforcement du haut du dos.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 6,
    difficulty: "beginner",
    equipment: [],
    instructions: [
      "Rapprochez les omoplates.",
      "Ne pas cambrer le bas du dos.",
      "Maintenez 5 secondes.",
      "Répétez 10 fois."
    ],
    contraindications: [
      "Ne pas hausser les épaules.",
      "Arrêter si douleur."
    ],
    approvedByProfessional: true,
    safetyNote: "Mouvement minime. Épaules basses."
  },
  {
    id: "pos-003",
    title: "Alignement debout contre un mur",
    category: "posture",
    description: "Conscience posturale debout.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 5,
    difficulty: "beginner",
    equipment: ["Mur"],
    instructions: [
      "Dos au mur, talons à 10 cm.",
      "Effleurez le mur avec la tête et les fesses.",
      "Maintenez 15 secondes."
    ],
    contraindications: ["Raideur cervicale."],
    approvedByProfessional: true,
    safetyNote: "Aucune force. Effleurer le mur."
  },

  // 4. MOBILITY
  {
    id: "mob-001",
    title: "Cercles d'épaules lents",
    category: "mobility",
    description: "Mobilité de la ceinture scapulaire.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 4,
    difficulty: "beginner",
    equipment: [],
    instructions: [
      "Levez légèrement les épaules.",
      "Roulez vers l'arrière.",
      "10 fois en arrière, 5 en avant."
    ],
    contraindications: ["Pas de cercles rapides."],
    approvedByProfessional: true,
    safetyNote: "Lent et doux."
  },
  {
    id: "mob-002",
    title: "Mobilité des chevilles assis",
    category: "mobility",
    description: "Flexion/extension des chevilles.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 5,
    difficulty: "beginner",
    equipment: ["Chaise"],
    instructions: [
      "Pointez les orteils vers le bas.",
      "Relevez vers vous.",
      "10 fois. 5 cercles dans chaque sens."
    ],
    contraindications: ["Entorse récente."],
    approvedByProfessional: true,
    safetyNote: "Lent et contrôlé."
  },
  {
    id: "mob-003",
    title: "Rotation douce du haut du corps",
    category: "mobility",
    description: "Rotation contrôlée du tronc.",
    videoUrl: "/videos/placeholder.mp4",
    durationMinutes: 6,
    difficulty: "intermediate",
    equipment: ["Chaise"],
    instructions: [
      "Bras croisés sur la poitrine.",
      "Tournez très légèrement à droite (max 20°).",
      "Revenez au centre. Alternez."
    ],
    contraindications: [
      "Éviter les rotations rapides.",
      "Fracture vertébrale récente (< 3 mois)."
    ],
    approvedByProfessional: true,
    safetyNote: "Amplitude MINIME. Jamais de rotation forcée."
  }
];

export const CATEGORY_LABELS: Record<Exercise["category"], string> = {
  balance: "Équilibre",
  strength: "Renforcement",
  posture: "Posture",
  mobility: "Mobilité",
};

export const CATEGORY_DESCRIPTIONS: Record<Exercise["category"], string> = {
  balance: "Stabiliser vos appuis et prévenir les chutes au quotidien avec un support sécurisé.",
  strength: "Stimuler la densité osseuse et protéger les articulations par des résistances douces.",
  posture: "Renforcer les muscles du haut du dos pour soutenir la colonne vertébrale.",
  mobility: "Préserver l'amplitude articulaire sans contrainte ni rotation forcée."
};

export const DIFFICULTY_LABELS: Record<Exercise["difficulty"], string> = {
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  advanced: "Avancé",
};
