export interface EducationArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  keyPoints: string[];
  paragraphs: string[];
}

export const educationArticles: EducationArticle[] = [
  {
    id: "edu-01",
    category: "Comprendre l'ostéoporose",
    readTime: "4 min de lecture",
    title: "Pourquoi le mouvement contrôlé protège le tissu osseux",
    summary:
      "L'os est un tissu vivant qui s'adapte aux contraintes mécaniques douces. Découvrez comment des exercices adaptés stimulent le remodelage osseux sans risque.",
    keyPoints: [
      "Les contractions musculaires exercent une traction bénéfique sur l'os.",
      "La régularité (3 à 5 séances courtes par semaine) prime sur l'intensité.",
      "L'appui stable élimine le stress lié à la peur de chuter."
    ],
    paragraphs: [
      "Contrairement aux idées reçues, l'immobilité fragilise davantage le squelette. Lorsqu'un muscle se contracte contre une résistance légère ou soutient le poids du corps, il transmet un signal mécanique aux ostéoblastes, les cellules responsables de la formation osseuse.",
      "Avec l'ostéoporose, l'objectif n'est jamais la performance ni le dépassement de la douleur. Des mouvements lents, réalisés avec une respiration fluide et un appui stable (dossier de chaise ou mur), apportent le stimulus idéal tout en préservant l'intégrité des vertèbres et des hanches."
    ]
  },
  {
    id: "edu-02",
    category: "Sécurité rachidienne",
    readTime: "5 min de lecture",
    title: "Protéger sa colonne : les mouvements à privilégier et ceux à éviter",
    summary:
      "Certaines flexions avant rapides ou rotations forcées augmentent la pression sur les corps vertébraux. Apprenez les repères simples d'alignement au quotidien.",
    keyPoints: [
      "Éviter d'arrondir le dos en flexion avant sous charge.",
      "Limiter toute rotation du tronc à une amplitude minime et sans élan.",
      "Privilégier l'autograndissement axial et la rétraction douce des omoplates."
    ],
    paragraphs: [
      "La zone thoracique et lombaire demande une attention particulière lorsque la densité minérale osseuse diminue. Se pencher brusquement vers l'avant pour ramasser un objet ou effectuer des redressements assis classiques concentre la pression sur l'avant des vertèbres.",
      "À l'inverse, les exercices d'extension douce du haut du dos et d'autograndissement assis ou contre un mur renforcent les muscles érecteurs du rachis. Ces muscles agissent comme un tuteur naturel, améliorant la posture debout et réduisant les tensions cervicales et lombaires."
    ]
  },
  {
    id: "edu-03",
    category: "Prévention des chutes",
    readTime: "4 min de lecture",
    title: "Améliorer son équilibre à la maison en toute confiance",
    summary:
      "La majorité des fractures liées à l'ostéoporose surviennent lors d'une chute domestique. Renforcer la proprioception des chevilles et des hanches réduit nettement ce risque.",
    keyPoints: [
      "Toujours installer un appui fixe à portée de main (chaise lourde, plan de travail).",
      "Dégager le sol des tapis glissants ou câbles avant chaque séance.",
      "Travailler la mobilité des chevilles pour améliorer le rattrapage d'équilibre."
    ],
    paragraphs: [
      "L'équilibre repose sur trois piliers : la vision, l'oreille interne et la proprioception des pieds et des chevilles. C'est pourquoi il est impératif de garder les yeux ouverts et un point d'appui stable pendant les exercices unipodaux ou les transferts de poids.",
      "En pratiquant régulièrement la marche talon-orteils le long d'un mur et les flexions-extensions des chevilles assis, vous améliorez la réactivité de vos appuis face aux irrégularités du sol."
    ]
  },
  {
    id: "edu-04",
    category: "Habitudes quotidiennes",
    readTime: "3 min de lecture",
    title: "Hydratation, vitamine D, calcium et régularité des séances",
    summary:
      "L'activité physique adaptée fonctionne en synergie avec le suivi médical, l'alimentation riche en calcium et un apport suffisant en vitamine D.",
    keyPoints: [
      "Associer activité physique modérée et suivi médical personnalisé.",
      "Maintenir une bonne hydratation avant et après chaque courte séance.",
      "Écouter les signaux articulaires : la moindre douleur impose une pause."
    ],
    paragraphs: [
      "L'exercice adapté constitue un pilier reconnu de la prise en charge non médicamenteuse de l'ostéoporose, en complément des recommandations nutritionnelles et des traitements prescrits par votre médecin ou rhumatologue.",
      "Intégrer des sessions de 10 à 15 minutes dans votre routine matinale permet de créer une habitude durable sans fatigue excessive. Notez vos séances dans votre suivi pour observer votre régularité sur plusieurs semaines."
    ]
  }
];
