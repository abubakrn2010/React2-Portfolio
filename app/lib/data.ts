
export type Project = {
    id: number
    title: string
    slug: string
    description: string
    technologies: string[]
    github: string
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Debt Management",
        slug: "debt-management",
        description: "A website for managing debts, contacts, payments and folders.",
        technologies: ["React", "Tailwind CSS", "Axios", "TanStack Query"],
        github: "https://github.com/abubakrn2010/depp.git"
    },
    {
        id: 2,
        title: "Todo App",
        slug: "todo-app",
        description: "A todo application with CRUD operations and user management.",
        technologies: ["React", "Redux Toolkit", "API"],
        github: "https://github.com/abubakrn2010/React2-Reduxswager.git"
    },
    {
        id: 3,
        title: "Restaurant Website",
        slug: "restaurant",
        description: "A modern and responsive restaurant website.",
        technologies: ["Next.js", "Tailwind CSS"],
        github: "#"
    }
]

export const skills: string[] = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Redux Toolkit",
    "TanStack Query",
    "Axios",
    "Git",
    "GitHub"
]
