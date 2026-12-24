
import { projects } from "@/app/lib/data"
import { notFound } from "next/navigation"
import Link from "next/link"


export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug
    }))
}

export default async function ProjectDetails({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params

    const project = projects.find((item) => item.slug === slug)

    if (!project) {
        notFound()
    }

    return (
        <main className="px-10 py-20">

            <h1 className="text-4xl font-bold mb-6">
                {project.title}
            </h1>

            <p className="text-gray-400 mb-8">
                {project.description}
            </p>

            <h2 className="text-2xl font-bold mb-4">
                Technologies
            </h2>

            <div className="flex flex-wrap gap-3 mb-8">
                {project.technologies.map((tech) => (
                    <span
                        key={tech}
                        className="bg-blue-600/20 text-blue-300 px-4 py-2 rounded-lg"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400"
            >
                View GitHub →
            </a>

            <div className="mt-8">
                <Link href="/projects" className="text-gray-400">
                    ← Back to Projects
                </Link>
            </div>

        </main>
    )
}
