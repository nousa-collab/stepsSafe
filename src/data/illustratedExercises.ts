import type { Exercise } from "./exercises";

export type AgeGroup = "under35" | "over35";
export type TargetSex = "femme" | "homme";

export interface IllustratedExercise {
  id: string;
  title: string;
  category: Exercise["category"];
  ageGroup: AgeGroup;
  targetSex: TargetSex;
  difficulty: Exercise["difficulty"];
  durationMinutes: number;
  imageUrl: string;
  imageAlt: string;
  description: string;
  equipment: string[];
  instructions: string[];
  contraindications: string[];
  safetyNote: string;
}

export const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  under35: "Moins de 35 ans (< 35 ans)",
  over35: "35 ans et plus (≥ 35 ans)",
};

export const illustratedExercises: IllustratedExercise[] = [
  // =========================================================
  // 1. FEMME — MOINS DE 35 ANS
  // =========================================================
  {
    id: "fem-u35-01",
    title: "Montée contrôlée sur plateforme avec appui",
    category: "balance",
    ageGroup: "under35",
    targetSex: "femme",
    difficulty: "beginner",
    durationMinutes: 8,
    imageUrl: "/assets/aistudio/image_22aee6c9.png",
    imageAlt:
      "Illustration en 3 étapes pour jeune femme : départ avec appui sur chaise, montée contrôlée sur plateforme de step, et descente maîtrisée",
    description:
      "Exercice sûr pour le renforcement osseux des membres inférieurs en 3 étapes : départ avec appui, montée par le talon et descente contrôlée.",
    equipment: ["Plateforme basse (step)", "Chaise stable ou mur"],
    instructions: [
      "Tenez-vous droit, appuyez-vous sur une chaise ou un mur pour la sécurité. Placez tout votre pied droit sur la plateforme.",
      "Soulevez tout votre corps en poussant sur le talon du pied avant tout en gardant le dos droit.",
      "Tenez-vous fermement sur la plateforme, puis descendez lentement et de manière contrôlée.",
      "Répétez l'exercice en alternant les jambes."
    ],
    contraindications: [
      "Éviter en cas de douleur aiguë au genou ou à la cheville.",
      "Ne pas utiliser une marche instable ou glissante.",
      "Arrêter immédiatement en cas de vertige."
    ],
    safetyNote:
      "Gardez un appui (chaise ou mur) à portée de main et posez tout le pied sur la plateforme."
  },
  {
    id: "fem-u35-02",
    title: "Step-up doux en charge pour la densité osseuse",
    category: "strength",
    ageGroup: "under35",
    targetSex: "femme",
    difficulty: "intermediate",
    durationMinutes: 10,
    imageUrl: "/assets/aistudio/image_694155ef.png",
    imageAlt:
      "Illustration montrant une jeune femme effectuant une montée douce sur step pour stimuler la densité osseuse de la hanche",
    description:
      "Montée douce en mise en charge contrôlée ciblant la stimulation osseuse de la hanche et du fémur proximal.",
    equipment: ["Plateforme stable (step)"],
    instructions: [
      "Posez le pied fermement au centre de la plateforme.",
      "Poussez à travers le talon pour monter sans élan ni saut.",
      "Redescendez lentement en contrôlant l'alignement du genou et du bassin."
    ],
    contraindications: [
      "Éviter tout rebond ou impulsion rapide.",
      "Déconseillé en cas d'instabilité sévère sans appui latéral."
    ],
    safetyNote:
      "Aucun impact ni saut : poussez lentement dans le talon et gardez le bassin stable."
  },
  {
    id: "fem-u35-03",
    title: "Flexion biceps et développé épaules avec haltères légers",
    category: "strength",
    ageGroup: "under35",
    targetSex: "femme",
    difficulty: "intermediate",
    durationMinutes: 10,
    imageUrl:
      "/assets/aistudio/_F5E3DC53-638C-455E-B453-30D4BB634FFD__0bdff346.png",
    imageAlt:
      "Illustration de femme effectuant des flexions de biceps puis un développé des épaules avec haltères légers et dos droit",
    description:
      "Renforcement progressif des bras et de la ceinture scapulaire avec haltères légers (ex. 2 kg) en maintenant un dos droit.",
    equipment: ["Haltères légers (1 à 2,5 kg)", "Tapis antidérapant"],
    instructions: [
      "Tenez-vous debout, pieds écartés à largeur d'épaules, dos droit et regard devant.",
      "Fléchissez lentement les coudes pour effectuer des curls biceps contrôlés.",
      "Enchaînez avec un développé au-dessus de la tête sans cambrer le bas du dos, puis redescendez doucement."
    ],
    contraindications: [
      "Douleur aiguë à l'épaule ou au coude.",
      "Ne pas utiliser de charges lourdes qui entraînent une cambrure lombaire."
    ],
    safetyNote:
      "Charges légères uniquement. Gardez le dos droit et évitez toute cambrure lombaire."
  },

  // =========================================================
  // 2. HOMME — MOINS DE 35 ANS
  // =========================================================
  {
    id: "hom-u35-01",
    title: "Pompes douces contre un mur (haut du corps)",
    category: "strength",
    ageGroup: "under35",
    targetSex: "homme",
    difficulty: "beginner",
    durationMinutes: 8,
    imageUrl: "/assets/aistudio/image_5016413c.png",
    imageAlt:
      "Illustration en 2 étapes d'un jeune homme réalisant des pompes contre un mur avec alignement tête-talons et coudes à 45 degrés",
    description:
      "Renforcement du haut du corps et stimulation osseuse des poignets et des épaules en appui mural sécurisé.",
    equipment: ["Mur dégagé", "Chaussures stables"],
    instructions: [
      "Placez les paumes à plat sur le mur à hauteur d'épaules, pieds écartés à largeur de hanches.",
      "Gardez le dos droit, les abdominaux engagés et le corps aligné de la tête aux talons.",
      "Fléchissez les coudes à environ 45° vers le mur puis repoussez lentement en expirant."
    ],
    contraindications: [
      "Douleur aiguë aux poignets ou aux épaules.",
      "Sol glissant (portez des chaussures adhérentes)."
    ],
    safetyNote:
      "Maintenez l'alignement tête-talons sans creuser le bas du dos."
  },
  {
    id: "hom-u35-02",
    title: "Tirage horizontal avec bande élastique",
    category: "posture",
    ageGroup: "under35",
    targetSex: "homme",
    difficulty: "beginner",
    durationMinutes: 8,
    imageUrl: "/assets/aistudio/image_33c53207.png",
    imageAlt:
      "Illustration en 3 étapes d'un jeune homme tirant une bande élastique fixée au mur en contractant les omoplates",
    description:
      "Renforcement des muscles posturaux du haut du dos en 3 étapes : position alignée, tirage contrôlé et retour lent.",
    equipment: ["Bande élastique légère", "Point d'ancrage mural solide"],
    instructions: [
      "Tenez-vous droit, pieds écartés de la largeur des épaules, dos bien aligné.",
      "Tirez la bande élastique vers vous en contractant les omoplates de manière contrôlée.",
      "Revenez lentement à la position initiale sans cambrer le dos. Répétez 10 à 12 fois."
    ],
    contraindications: [
      "Ne pas hausser les épaules pendant le tirage.",
      "Vérifier la solidité de l'attache de l'élastique avant de tirer."
    ],
    safetyNote:
      "Mouvement lent sans à-coups : ne cambrez pas le dos lors du retour."
  },
  {
    id: "hom-u35-03",
    title: "Équilibre sur un pied avec appui sur chaise",
    category: "balance",
    ageGroup: "under35",
    targetSex: "homme",
    difficulty: "intermediate",
    durationMinutes: 6,
    imageUrl:
      "/assets/aistudio/_DB7038AB-1C6E-428F-9E36-858BB9FF54B0__30d7760e.png",
    imageAlt:
      "Illustration d'un jeune homme en équilibre sur une jambe près d'une chaise stable, focus sur l'alignement et l'ancrage au sol",
    description:
      "Travail de stabilité unipodale et de prévention des chutes en maintenant un appui léger sur une chaise stable.",
    equipment: ["Chaise stable", "Chaussures de sport stables"],
    instructions: [
      "Tenez-vous grand près d'une chaise stable, main posée légèrement sur le dossier.",
      "Transférez votre poids sur une jambe en gardant le tronc engagé et droit.",
      "Soulevez légèrement l'autre pied du sol et maintenez 10 à 30 secondes (2 à 3 fois par côté)."
    ],
    contraindications: [
      "Éviter en cas de vertige ou d'entorse récente de la cheville.",
      "Ne jamais fermer les yeux pendant l'exercice."
    ],
    safetyNote:
      "Privilégiez le contrôle et l'alignement plutôt que la hauteur du genou."
  },

  // =========================================================
  // 3. FEMME — 35 ANS ET PLUS
  // =========================================================
  {
    id: "fem-o35-01",
    title: "Tirage assis avec bande élastique sous les pieds",
    category: "strength",
    ageGroup: "over35",
    targetSex: "femme",
    difficulty: "beginner",
    durationMinutes: 10,
    imageUrl:
      "/assets/aistudio/_8EB2B4CC-50C9-4700-9A7F-74DAFF00593E__166354f8.png",
    imageAlt:
      "Illustration d'une femme de plus de 35 ans assise sur une chaise stable, tirant une bande élastique placée sous ses pieds pour renforcer le dos",
    description:
      "Renforcement sécurisé du haut du dos et des bras en position assise stable avec résistance légère sous les pieds.",
    equipment: ["Chaise stable", "Bande élastique avec poignées"],
    instructions: [
      "Asseyez-vous bien droite sur une chaise stable, pieds légèrement en avant et bande élastique calée sous la voûte plantaire.",
      "Tirez les coudes doucement vers l'arrière en gardant les épaules basses et le buste aligné.",
      "Revenez lentement à la position initiale sans relâcher brutalement."
    ],
    contraindications: [
      "Douleur aiguë aux épaules ou aux poignets.",
      "S'assurer que la bande est bien calée sous les chaussures avant de tirer."
    ],
    safetyNote:
      "Restez assise dos droit sans arrondir les lombaires ni hausser les épaules."
  },
  {
    id: "fem-o35-02",
    title: "Abduction de hanche debout avec chaise et élastique",
    category: "balance",
    ageGroup: "over35",
    targetSex: "femme",
    difficulty: "intermediate",
    durationMinutes: 8,
    imageUrl: "/assets/aistudio/image_423011e5.png",
    imageAlt:
      "Illustration en 3 étapes pour femme : départ mains sur chaise, écartement latéral lent de la jambe avec élastique aux chevilles, retour contrôlé",
    description:
      "Renforcement des stabilisateurs latéraux de la hanche et équilibre debout avec appui constant des deux mains sur une chaise.",
    equipment: ["Chaise stable", "Mini-bande élastique légère"],
    instructions: [
      "Tenez-vous droit près d'une chaise pour l'équilibre, gardez le dos bien droit et les abdominaux engagés.",
      "Écartez lentement une jambe sur le côté sans pencher le buste. Contrôlez le mouvement.",
      "Revenez doucement à la position de départ. Répétez l'exercice des deux côtés."
    ],
    contraindications: [
      "Éviter en cas de douleur importante de hanche ou de prothèse récente sans avis médical.",
      "Ne jamais lâcher le dossier de la chaise."
    ],
    safetyNote:
      "Gardez les deux mains sur la chaise et le buste parfaitement vertical."
  },
  {
    id: "fem-o35-03",
    title: "Extension des omoplates assis avec bande élastique",
    category: "posture",
    ageGroup: "over35",
    targetSex: "femme",
    difficulty: "beginner",
    durationMinutes: 8,
    imageUrl: "/assets/aistudio/image_0e7f990e.png",
    imageAlt:
      "Illustration en 3 étapes d'une femme assise sur chaise tirant une bande élastique devant la poitrine en serrant les omoplates",
    description:
      "Ouverture thoracique et renforcement des muscles entre les omoplates pour soutenir la posture assise et debout.",
    equipment: ["Chaise stable", "Bande élastique légère"],
    instructions: [
      "Asseyez-vous ou tenez-vous droit. Tenez la bande élastique devant vous avec les mains écartées.",
      "Tirez doucement la bande vers votre poitrine en serrant les omoplates. Gardez le dos droit.",
      "Revenez lentement à la position initiale. Répétez 10 à 12 fois pour améliorer la posture."
    ],
    contraindications: [
      "Ne pas hausser les épaules vers les oreilles.",
      "Arrêter immédiatement en cas de douleur cervicale ou d'épaule."
    ],
    safetyNote:
      "Amplitude douce et respiratoire : ne cambrez jamais le bas du dos."
  },

  // =========================================================
  // 4. HOMME — 35 ANS ET PLUS
  // =========================================================
  {
    id: "hom-o35-01",
    title: "Pompes douces contre un mur (Hommes 35+)",
    category: "strength",
    ageGroup: "over35",
    targetSex: "homme",
    difficulty: "beginner",
    durationMinutes: 8,
    imageUrl:
      "/assets/aistudio/_F57E3865-B2D1-479D-9486-745155DD19CD__029d818d.png",
    imageAlt:
      "Illustration en 3 étapes pour homme de plus de 35 ans : position mains contre le mur à hauteur d'épaules, flexion contrôlée dos droit, poussée douce",
    description:
      "Renforcement osseux du haut du corps et du tronc en 3 étapes : position, flexion contrôlée et poussée sans cambrer le dos.",
    equipment: ["Mur dégagé", "Tapis ou chaussures antidérapantes"],
    instructions: [
      "Placez vos mains à hauteur d'épaules contre le mur, pieds écartés de la largeur des hanches.",
      "Fléchissez lentement les coudes en gardant le dos bien droit et le corps aligné.",
      "Poussez sur vos mains pour revenir à la position initiale sans cambrer le dos. Répétez 10 fois."
    ],
    contraindications: [
      "Douleur aiguë aux poignets, coudes ou épaules.",
      "Éviter sur un sol glissant."
    ],
    safetyNote:
      "Gardez le dos droit et aligné tout au long du mouvement, sans cambrure."
  },
  {
    id: "hom-o35-02",
    title: "Pont fessier au sol avec soutien cervical",
    category: "strength",
    ageGroup: "over35",
    targetSex: "homme",
    difficulty: "intermediate",
    durationMinutes: 10,
    imageUrl:
      "/assets/aistudio/_38970B3D-48AC-48E4-91A4-E78C19A0A4B2__9451a7f5.png",
    imageAlt:
      "Illustration en 2 étapes d'un homme allongé sur tapis avec un coussin plat sous la tête, genoux fléchis, soulevant doucement le bassin en pont fessier",
    description:
      "Renforcement des fessiers, des hanches et des extenseurs lombaires au sol avec coussin plat de maintien sous la tête.",
    equipment: ["Tapis de sol", "Petit coussin plat ou serviette pliée"],
    instructions: [
      "Allongez-vous sur le dos, genoux fléchis et pieds à plat au sol, avec un petit coussin plat sous la tête et la nuque.",
      "Contractez les fessiers et soulevez doucement le bassin en gardant le dos droit et sans forcer sur le cou.",
      "Maintenez 3 secondes en haut puis reposez le bassin vertèbre après vertèbre."
    ],
    contraindications: [
      "Douleur vertébrale aiguë ou difficulté à se relever du sol sans aide.",
      "Ne pas monter le bassin trop haut afin d'éviter l'hyperextension lombaire."
    ],
    safetyNote:
      "Soutenez toujours la nuque avec un coussin plat et ne cambrez pas le bas du dos."
  },
  {
    id: "hom-o35-03",
    title: "Élévations des talons debout avec appui sur chaise",
    category: "balance",
    ageGroup: "over35",
    targetSex: "homme",
    difficulty: "beginner",
    durationMinutes: 6,
    imageUrl: "/assets/aistudio/image_56f2aa53.png",
    imageAlt:
      "Illustration d'un homme debout tenant fermement le dossier d'une chaise stable et soulevant doucement les talons pour renforcer mollets, chevilles et équilibre",
    description:
      "Renforcement des mollets et des chevilles avec appui stable sur une chaise pour sécuriser la marche et l'équilibre.",
    equipment: ["Chaise stable"],
    instructions: [
      "Tenez-vous droit derrière une chaise solide, les deux mains posées sur le dossier pour l'appui.",
      "Soulevez lentement les talons le plus haut possible sans pencher le buste en avant, puis faites une courte pause.",
      "Redescendez lentement les talons au sol de manière contrôlée."
    ],
    contraindications: [
      "Entorse récente ou douleur aiguë au tendon d'Achille.",
      "Arrêter immédiatement en cas de vertige ou de crampe."
    ],
    safetyNote:
      "Appui obligatoire sur une chaise stable. Montée et descente lentes."
  }
];
