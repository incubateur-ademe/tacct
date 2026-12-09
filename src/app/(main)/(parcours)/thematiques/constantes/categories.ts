type NoeudRoue = {
  id: string;
  label: string;
  x: number;
  y: number;
  size: number;
  color: string;
  textColor: string;
  labelRadius?: number;
  category?: string;
  originalIndex?: number;
};

export const nodeCategoryMapping = {
  // Cadre de vie
  'Continuité des services': 'Cadre de vie',
  Bâtiment: 'Cadre de vie',
  Aménagement: 'Cadre de vie',
  'Confort thermique': 'Cadre de vie',
  Santé: 'Cadre de vie',
  'Gestion des risques': 'Cadre de vie',
  // Ressources naturelle
  Forêts: 'Ressources naturelles',
  Eau: 'Ressources naturelles',
  Biodiversité: 'Ressources naturelles',
  Air: 'Ressources naturelles',
  // Ressources économiques
  Entreprises: 'Ressources économiques',
  Tourisme: 'Ressources économiques',
  Agriculture: 'Ressources économiques',
  Sylviculture: 'Ressources économiques'
};

type ThematiqueRoue = {
  label: string;
  labelRadius?: number;
  xOffset?: number;
  yOffset?: number;
  icon: string;
  disabled: boolean;
  nouveaute?: { titre: string; texte?: string };
  liens?: string[];
};

export const nomThematiques: ThematiqueRoue[] = [
  {
    label: 'Bâtiment',
    labelRadius: 260,
    xOffset: 17,
    yOffset: -20,
    icon: '🏠',
    disabled: false,
    liens: ['']
  },
  {
    label: 'Continuité des services',
    labelRadius: 280,
    xOffset: 22,
    yOffset: -38,
    icon: '🛠️',
    disabled: true,
    liens: ['Confort thermique', 'Gestion des risques', 'Santé']
  },
  {
    label: 'Santé',
    xOffset: 15,
    yOffset: -15,
    icon: '🏥',
    disabled: false,
    liens: ['Confort thermique', 'Eau', "Qualité de l'air", 'Biodiversité']
  },
  {
    label: 'Confort thermique',
    labelRadius: 250,
    xOffset: -5,
    yOffset: -5,
    icon: '🌡️',
    disabled: false,
    liens: ['Santé', 'Aménagement', 'Bâtiment', 'Tourisme']
  },
  {
    label: 'Aménagement',
    labelRadius: 290,
    xOffset: -20,
    yOffset: -45,
    icon: '🏗️',
    disabled: false
  },
  {
    label: 'Gestion des risques',
    labelRadius: 270,
    xOffset: -10,
    yOffset: -15,
    icon: '🚧',
    disabled: false
  },
  {
    label: 'Forêts',
    labelRadius: 260,
    icon: '🌳',
    disabled: false,
    nouveaute: { titre: 'Nouvelle thématique disponible' },
    liens: []
  },
  {
    label: 'Eau',
    icon: '💧',
    xOffset: -5,
    yOffset: 10,
    disabled: false
  },
  {
    label: 'Air',
    labelRadius: 240,
    xOffset: -30,
    yOffset: 20,
    icon: '💨',
    disabled: false,
    liens: ['Santé', 'Biodiversité']
  },
  {
    label: 'Biodiversité',
    labelRadius: 260,
    xOffset: -25,
    yOffset: 25,
    icon: '🌼',
    disabled: false,
    liens: [
      'Aménagement',
      'Agriculture',
      'Tourisme',
      'Eau',
      'Air',
      'Gestion des risques'
    ]
  },
  {
    label: 'Tourisme',
    labelRadius: 260,
    xOffset: 35,
    yOffset: 27,
    icon: '🏖️',
    disabled: false,
    nouveaute: { titre: 'Nouvelle thématique disponible' },
    liens: []
  },
  {
    label: 'Entreprises',
    labelRadius: 260,
    xOffset: 50,
    yOffset: 40,
    icon: '🏢',
    disabled: true,
    liens: []
  },
  {
    label: 'Sylviculture',
    labelRadius: 275,
    xOffset: 12,
    yOffset: 32,
    icon: '🪵',
    disabled: false,
    nouveaute: { titre: 'Nouvelle thématique disponible' },
    liens: []
  },
  {
    label: 'Agriculture',
    labelRadius: 280,
    xOffset: -2,
    yOffset: 0,
    icon: '🌾',
    disabled: false,
    liens: ['Eau', 'Santé', 'Biodiversité', 'Tourisme']
  }
];

// liens entre les thématiques
export const liensEntreThematiques = [
  // Aménagement
  {
    source: 'Aménagement',
    target: 'Continuité des services',
    curve: 1,
    curveRadius: 0.5
  },
  {
    source: 'Aménagement',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.7
  },
  {
    source: 'Aménagement',
    target: 'Gestion des risques',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Aménagement',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 0.15
  },
  // Eau
  {
    source: 'Eau',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.25
  },
  {
    source: 'Eau',
    target: 'Tourisme',
    curve: 1,
    curveRadius: 0.4
  },
  {
    source: 'Eau',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 0.6
  },
  {
    source: 'Eau',
    target: 'Gestion des risques',
    curve: 1,
    curveRadius: 0.6
  },
  {
    source: 'Eau',
    target: 'Agriculture',
    curve: 1,
    curveRadius: 0.1
  },
  // Agriculture
  {
    source: 'Agriculture',
    target: 'Eau',
    curve: 1,
    curveRadius: 0.1
  },
  {
    source: 'Agriculture',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.4
  },
  {
    source: 'Agriculture',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 0.28
  },
  {
    source: 'Agriculture',
    target: 'Tourisme',
    curve: 1,
    curveRadius: 0.4
  },
  // Biodiversité
  {
    source: 'Biodiversité',
    target: 'Agriculture',
    curve: 1,
    curveRadius: 0.28
  },
  {
    source: 'Biodiversité',
    target: 'Aménagement',
    curve: 1,
    curveRadius: 0.25
  },
  {
    source: 'Biodiversité',
    target: 'Tourisme',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Biodiversité',
    target: 'Eau',
    curve: 1,
    curveRadius: 0.8
  },
  {
    source: 'Biodiversité',
    target: 'Air',
    curve: 1,
    curveRadius: 1
  },
  // Confort thermique
  {
    source: 'Confort thermique',
    target: 'Santé',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Confort thermique',
    target: 'Bâtiment',
    curve: 1,
    curveRadius: 0.5
  },
  {
    source: 'Confort thermique',
    target: 'Aménagement',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Confort thermique',
    target: 'Tourisme',
    curve: 1,
    curveRadius: 0.05
  },
  // Gestion des risques
  {
    source: 'Gestion des risques',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.5
  },
  {
    source: 'Gestion des risques',
    target: 'Confort thermique',
    curve: 1,
    curveRadius: 0.7
  },
  {
    source: 'Gestion des risques',
    target: 'Bâtiment',
    curve: 1,
    curveRadius: 0.25 //0.5
  },
  {
    source: 'Gestion des risques',
    target: 'Continuité des services',
    curve: 1,
    curveRadius: 0.38
  },
  {
    source: 'Gestion des risques',
    target: 'Sylviculture',
    curve: 1,
    curveRadius: 0.05 //0.15
  },
  {
    source: 'Gestion des risques',
    target: 'Agriculture',
    curve: 1,
    curveRadius: 0.15 //0.25
  },
  {
    source: 'Gestion des risques',
    target: 'Tourisme',
    curve: 1,
    curveRadius: 0.15 //0.05
  },
  {
    source: 'Gestion des risques',
    target: 'Entreprises',
    curve: 1,
    curveRadius: 0.05
  },
  {
    source: 'Gestion des risques',
    target: 'Air',
    curve: 1,
    curveRadius: 0.4 //0.15
  },
  {
    source: 'Gestion des risques',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 0.28
  },
  {
    source: 'Gestion des risques',
    target: 'Eau',
    curve: 1,
    curveRadius: 0.6
  },
  {
    source: 'Gestion des risques',
    target: 'Forêts',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Gestion des risques',
    target: 'Aménagement',
    curve: 1,
    curveRadius: 1
  },
  // Santé
  {
    source: 'Santé',
    target: 'Confort thermique',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Santé',
    target: 'Eau',
    curve: 1,
    curveRadius: 0.25
  },
  {
    source: 'Santé',
    target: 'Biodiversité',
    curve: -1,
    curveRadius: 0.05
  },
  {
    source: 'Santé',
    target: 'Air',
    curve: 1,
    curveRadius: 0.15
  },
  // Forêts
  {
    source: 'Forêts',
    target: 'Sylviculture',
    curve: 1,
    curveRadius: 0.15
  },
  {
    source: 'Forêts',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 0.4
  },
  {
    source: 'Forêts',
    target: 'Gestion des risques',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Forêts',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.28
  },
  {
    source: 'Forêts',
    target: 'Eau',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Forêts',
    target: 'Tourisme',
    curve: 1,
    curveRadius: 0.28
  },
  // Sylviculture
  {
    source: 'Sylviculture',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 0.4
  },
  {
    source: 'Sylviculture',
    target: 'Forêts',
    curve: 1,
    curveRadius: 0.15
  },
  {
    source: 'Sylviculture',
    target: 'Entreprises',
    curve: 1,
    curveRadius: 1
  },

  // Air
  {
    source: 'Air',
    target: 'Biodiversité',
    curve: 1,
    curveRadius: 1
  },
  {
    source: 'Air',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.15
  },
  //Bâtiment
  {
    source: 'Bâtiment',
    target: 'Gestion des risques',
    curve: 1,
    curveRadius: 0.25 //0.5
  },
  {
    source: 'Bâtiment',
    target: 'Confort thermique',
    curve: 1,
    curveRadius: 0.5
  },
  {
    source: 'Bâtiment',
    target: 'Santé',
    curve: 1,
    curveRadius: 0.6
  },
  // Tourisme
  {
    source: 'Tourisme',
    target: 'Eau',
    curve: 1,
    curveRadius: 0.4
  },
  {
    source: 'Tourisme',
    target: 'Forêts',
    curve: 1,
    curveRadius: 0.28
  },
  {
    source: 'Tourisme',
    target: 'Confort thermique',
    curve: 1,
    curveRadius: 0.05
  },
  {
    source: 'Tourisme',
    target: 'Agriculture',
    curve: 1,
    curveRadius: 0.4
  }
];

// Grouper les nœuds par catégorie avec leurs indices d'origine
export const categoriesNoeuds = {
  'Cadre de vie': [] as NoeudRoue[],
  'Ressources naturelles': [] as NoeudRoue[],
  'Ressources économiques': [] as NoeudRoue[]
};

export const PositionArcsDonut = (
  category: string
): { startAngle: number; endAngle: number } => {
  let startAngle = 0;
  let endAngle = 0;

  if (category === 'Cadre de vie') {
    startAngle = (4 * 2 * Math.PI) / 14 + 0.02; // Position de départ (en radians)
    endAngle = (10 * 2 * Math.PI) / 14 - 0.02; // Position de fin (en radians)
  } else if (category === 'Ressources naturelles') {
    startAngle = (10 * 2 * Math.PI) / 14 + 0.02;
    endAngle = ((2 * Math.PI) / 14) * 14 - 0.02;
  } else if (category === 'Ressources économiques') {
    startAngle = 0 + 0.02;
    endAngle = (4 * 2 * Math.PI) / 14 - 0.02;
  }

  return { startAngle, endAngle };
};
