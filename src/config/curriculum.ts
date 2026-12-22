export type BranchId =
  | 'algebra'
  | 'analysis'
  | 'probs-stats'
  | 'topology-geometry';

export interface CourseMeta {
  slug: string;
  branch: BranchId;
  title: string;
}

export interface BranchMeta {
  id: BranchId;
  title: string;
}

export const BRANCHES: BranchMeta[] = [
  { id: 'algebra', title: 'Algebra' },
  { id: 'analysis', title: 'Analysis' },
  { id: 'probs-stats', title: 'Probs + Stats' },
  { id: 'topology-geometry', title: 'Topology + Geometry' },
];

export const COURSES: CourseMeta[] = [
  // Algebra
  { slug: 'linear-algebra', branch: 'algebra', title: 'Linear Algebra' },
  { slug: 'abstract-algebra', branch: 'algebra', title: 'Abstract Algebra' },
  { slug: 'lie-algebra', branch: 'algebra', title: 'Lie Algebra' },
  { slug: 'number-theory', branch: 'algebra', title: 'Number Theory' },

  // Analysis
  { slug: 'analysis', branch: 'analysis', title: 'Analysis' },
  { slug: 'complex-analysis', branch: 'analysis', title: 'Complex Analysis' },
  { slug: 'real-analysis', branch: 'analysis', title: 'Real Analysis' },

  // Probs + Stats
  { slug: 'probability-theory', branch: 'probs-stats', title: 'Probability Theory' },
  { slug: 'mathematical-statistics', branch: 'probs-stats', title: 'Mathematical Statistics' },

  // Topology + Geometry
  { slug: 'topology', branch: 'topology-geometry', title: 'Topology' },
  { slug: 'differential-geometry', branch: 'topology-geometry', title: 'Differential Geometry' },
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
