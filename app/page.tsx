
import Link from "next/link"
import { Suspense } from "react"
import { projects, skills } from "@/app/lib/data"
import { getPosts } from "@/app/lib/posts"

async function LatestPosts() {
    const posts = await getPosts()

    return (
        <div className="grid md:grid-cols-2 gap-6">
            {posts.slice(0, 2).map((post) => (
                <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="bg-[#171f35] p-6 rounded-2xl"
                >
                    <h3 className="text-xl font-bold mb-3">
                        {post.title}
                    </h3>

                    <p className="text-gray-400">
                        {post.description}
                    </p>
                </Link>
            ))}
        </div>
    )
}

export default function Home() {
    return (
        <main className="px-10">

            <section className="min-h-[75vh] flex flex-col justify-center">
                <p className="text-blue-400 mb-4">
                    Hello, I'm
                </p>

                <h1 className="text-6xl font-bold mb-6">
                    Abubakr Nazarov
                </h1>

                <h2 className="text-3xl text-gray-400 mb-6">
                    Frontend Developer
                </h2>

                <p className="text-gray-400 max-w-xl mb-8">
                    I build modern websites and web applications
                    using React and Next.js.
                </p>

                <div className="flex gap-4">
                    <Link
                        href="/projects"
                        className="bg-blue-600 px-6 py-3 rounded-xl"
                    >
                        My Projects
                    </Link>

                    <Link
                        href="/contact"
                        className="border border-gray-600 px-6 py-3 rounded-xl"
                    >
                        Contact Me
                    </Link>
                </div>
            </section>

            <section className="py-16">
                <h2 className="text-3xl font-bold mb-8">
                    My Skills
                </h2>

                <div className="flex flex-wrap gap-4">
                    {skills.map((skill) => (
                        <div
                            key={skill}
                            className="bg-[#171f35] px-5 py-3 rounded-xl"
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-16">
                <h2 className="text-3xl font-bold mb-8">
                    Featured Projects
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-[#171f35] p-6 rounded-2xl"
                        >
                            <h3 className="text-xl font-bold mb-3">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 mb-5">
                                {project.description}
                            </p>

                            <Link
                                href={`/projects/${project.slug}`}
                                className="text-blue-400"
                            >
                                View Project →
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-16">
                <h2 className="text-3xl font-bold mb-8">
                    Latest Blog Posts
                </h2>

                <Suspense >
                    <LatestPosts />
                </Suspense>
            </section>

        </main>
    )
}
