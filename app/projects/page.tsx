
"use client"

import { useState } from "react"
import Link from "next/link"
import { projects, Project } from "@/app/lib/data"

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    return (
        <main className="px-10 py-16">

            <h1 className="text-4xl font-bold mb-10">
                My Projects
            </h1>

            <div className="grid md:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-[#171f35] p-6 rounded-2xl"
                    >
                        <h2 className="text-2xl font-bold mb-4">
                            {project.title}
                        </h2>

                        <p className="text-gray-400 mb-5">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-lg"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <button
                            onClick={() => setSelectedProject(project)}
                            className="bg-blue-600 px-4 py-2 rounded-lg mr-3"
                        >
                            Preview
                        </button>

                        <Link
                            href={`/projects/${project.slug}`}
                            className="text-blue-400"
                        >
                            Details →
                        </Link>
                    </div>
                ))}
            </div>

            {selectedProject && (
                <div
                    onClick={() => setSelectedProject(null)}
                    className="fixed inset-0 bg-black/80 flex items-center justify-center p-5 z-50"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-[#171f35] p-8 rounded-2xl max-w-lg w-full"
                    >
                        <button
                            onClick={() => setSelectedProject(null)}
                            className="float-right text-gray-400"
                        >
                            ✕
                        </button>

                        <h2 className="text-2xl font-bold mb-4">
                            {selectedProject.title}
                        </h2>

                        <p className="text-gray-400 mb-6">
                            {selectedProject.description}
                        </p>

                        <a
                            href={selectedProject.github}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-400"
                        >
                            GitHub →
                        </a>
                    </div>
                </div>
            )}

        </main>
    )
}
