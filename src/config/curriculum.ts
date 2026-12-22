export type BranchId =
  | 'algebra'
  | 'analysis'
  | 'probs-stats'
  | 'topology-geometry';

export type CourseLevel = 'undergrad' | 'grad' | 'mixed';
export type StudyStatus = 'planned' | 'studying' | 'completed';

export interface CourseMeta {
  slug: string;
  branch: BranchId;
  title: string;
  level: CourseLevel;
  status: StudyStatus;
  description: string;
  textbooks?: string[];
  prerequisites?: string[];
}

export interface BranchMeta {
  id: BranchId;
  title: string;
  description: string;
}

export const BRANCHES: BranchMeta[] = [
  {
    id: 'algebra',
    title: 'Algebra',
    description: 'Linear algebra, abstract algebra, Lie algebras, and number theory.',
  },
  {
    id: 'analysis',
    title: 'Analysis',
    description: 'Undergraduate analysis, complex analysis, measure theory, and integration.',
  },
  {
    id: 'probs-stats',
    title: 'Probs + Stats',
    description: 'Measure-theoretic probability theory and mathematical statistics.',
  },
  {
    id: 'topology-geometry',
    title: 'Topology + Geometry',
    description: 'Point-set topology, manifolds, curvature, and differential geometry.',
  },
];

export const COURSES: CourseMeta[] = [
  // Algebra
  {
    slug: 'linear-algebra',
    branch: 'algebra',
    title: 'Linear Algebra',
    level: 'undergrad',
    status: 'studying',
    description: 'Vector spaces, linear maps, eigenvalues, inner product spaces, and spectral theorems.',
    textbooks: [
      'Friedberg, Insel, Spence — Linear Algebra',
      'Axler — Linear Algebra Done Right',
    ],
  },
  {
    slug: 'abstract-algebra',
    branch: 'algebra',
    title: 'Abstract Algebra',
    level: 'undergrad',
    status: 'planned',
    description: 'Groups, rings, fields, modules, and Galois theory.',
    textbooks: ['Dummit & Foote — Abstract Algebra'],
    prerequisites: ['linear-algebra'],
  },
  {
    slug: 'lie-algebra',
    branch: 'algebra',
    title: 'Lie Algebra',
    level: 'grad',
    status: 'studying',
    description: 'Lie brackets, solvable and nilpotent Lie algebras, semisimple structure, and root systems.',
    textbooks: [
      'Humphreys — Introduction to Lie Algebras and Representation Theory',
      'Hall — Lie Groups, Lie Algebras, and Representations',
    ],
    prerequisites: ['linear-algebra', 'abstract-algebra'],
  },
  {
    slug: 'number-theory',
    branch: 'algebra',
    title: 'Number Theory',
    level: 'undergrad',
    status: 'planned',
    description: 'Congruences, quadratic reciprocity, arithmetic functions, and algebraic number theory.',
    textbooks: [
      'Burton — Elementary Number Theory',
      'Ireland & Rosen — A Classical Introduction to Modern Number Theory',
    ],
  },

  // Analysis
  {
    slug: 'analysis',
    branch: 'analysis',
    title: 'Analysis',
    level: 'undergrad',
    status: 'planned',
    description: 'Real numbers, metric spaces, sequences, series, continuity, differentiation, and Riemann integration.',
    textbooks: [
      'Rudin — Principles of Mathematical Analysis',
      'Abbott — Understanding Analysis',
    ],
  },
  {
    slug: 'complex-analysis',
    branch: 'analysis',
    title: 'Complex Analysis',
    level: 'undergrad',
    status: 'planned',
    description: 'Holomorphic functions, Cauchy integral theorem, Laurent series, residues, and conformal mappings.',
    textbooks: [
      'Stein & Shakarchi — Complex Analysis',
      'Ahlfors — Complex Analysis',
    ],
    prerequisites: ['analysis'],
  },
  {
    slug: 'real-analysis',
    branch: 'analysis',
    title: 'Real Analysis',
    level: 'grad',
    status: 'studying',
    description: 'Sigma-algebras, Lebesgue measure and integration, convergence theorems, Lp spaces, and Radon–Nikodym.',
    textbooks: [
      'Folland — Real Analysis',
      'Stein & Shakarchi — Real Analysis',
    ],
    prerequisites: ['analysis'],
  },

  // Probs + Stats
  {
    slug: 'probability-theory',
    branch: 'probs-stats',
    title: 'Probability Theory',
    level: 'grad',
    status: 'planned',
    description: 'Probability spaces, conditional expectation, martingales, laws of large numbers, and central limit theorems.',
    textbooks: [
      'Durrett — Probability: Theory and Examples',
      'Williams — Probability with Martingales',
    ],
    prerequisites: ['real-analysis'],
  },
  {
    slug: 'mathematical-statistics',
    branch: 'probs-stats',
    title: 'Mathematical Statistics',
    level: 'undergrad',
    status: 'planned',
    description: 'Sufficiency, maximum likelihood estimation, hypothesis testing, Bayesian inference, and asymptotics.',
    textbooks: [
      'Casella & Berger — Statistical Inference',
      'Hogg, McKean, Craig — Introduction to Mathematical Statistics',
    ],
    prerequisites: ['probability-theory'],
  },

  // Topology + Geometry
  {
    slug: 'topology',
    branch: 'topology-geometry',
    title: 'Topology',
    level: 'undergrad',
    status: 'planned',
    description: 'Topological spaces, continuity, connectedness, compactness, separation axioms, and fundamental groups.',
    textbooks: ['Munkres — Topology'],
    prerequisites: ['analysis'],
  },
  {
    slug: 'differential-geometry',
    branch: 'topology-geometry',
    title: 'Differential Geometry',
    level: 'grad',
    status: 'planned',
    description: 'Curves and surfaces, smooth manifolds, tangent bundles, differential forms, and Riemannian metrics.',
    textbooks: [
      'do Carmo — Differential Geometry of Curves and Surfaces',
      'Lee — Introduction to Smooth Manifolds',
    ],
    prerequisites: ['linear-algebra', 'analysis', 'topology'],
  },
];

export const BRANCH_MAP = Object.fromEntries(
  BRANCHES.map((b) => [b.id, b]),
) as Record<BranchId, BranchMeta>;

export const COURSE_MAP = Object.fromEntries(
  COURSES.map((c) => [c.slug, c]),
) as Record<string, CourseMeta>;

export function getCoursesByBranch(branchId: BranchId): CourseMeta[] {
  return COURSES.filter((c) => c.branch === branchId);
}

export const LEVEL_LABELS: Record<CourseLevel, string> = {
  undergrad: 'Undergrad',
  grad: 'Grad',
  mixed: 'Undergrad / Grad',
};

export const STATUS_LABELS: Record<StudyStatus, string> = {
  planned: 'Planned',
  studying: 'In Progress',
  completed: 'Completed',
};
