export interface Project {
  title: string;
  slug: string;
  description: string;
  image: string | null;
  status: "planned" | "in-development" | "completed";
  technologies: string[];
}

export const projects: Project[] = [
  {
    title: "Alder & Vale",
    slug: "alder-and-vale",
    description: "",
    image: null,
    status: "planned",
    technologies: [],
  },
  {
    title: "Filterra",
    slug: "filterra",
    description: "",
    image: null,
    status: "planned",
    technologies: [],
  },
  {
    title: "Clarus",
    slug: "clarus",
    description: "",
    image: null,
    status: "planned",
    technologies: [],
  },
  {
    title: "Atlas",
    slug: "atlas",
    description: "",
    image: null,
    status: "planned",
    technologies: [],
  },
];
