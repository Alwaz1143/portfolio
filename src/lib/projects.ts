export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  category: string;
  image?: string;
  featured?: boolean;
};

// Add real portfolio work here. Empty by design until project details are provided.
export const projects: Project[] = [];
