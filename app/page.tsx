
import Link from "next/link"
import Image from "next/image"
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
                    className="group bg-[#111a30] border border-white/10 p-7 rounded-2xl hover:border-blue-500/50 hover:-translate-y-2 transition duration-300"
                >
                    <div className="flex justify-between items-center mb-5">
                        <span className="text-blue-400 text-sm">
                            Latest Article
                        </span>
                        <span className="text-gray-500 group-hover:text-blue-400 transition">
                            ↗
                        </span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition">
                        {post.title}
                    </h3>

                    <p className="text-gray-400 leading-7">
                        {post.description}
                    </p>
                </Link>
            ))}
        </div>
    )
}

export default function Home() {
    return (
        <main className="bg-[#080e1d] text-white overflow-hidden">

            {/* HERO */}

            <section className="relative min-h-[90vh] flex items-center px-6 md:px-16 lg:px-24 py-20">

                <div className="absolute top-20 right-10 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full" />

                <div className="absolute bottom-10 left-10 w-72 h-72 bg-violet-600/20 blur-[120px] rounded-full" />

                <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto w-full">

                    <div>
                        <div className="inline-flex items-center gap-3 border border-blue-500/30 bg-blue-500/10 rounded-full px-5 py-2 mb-8">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-sm text-blue-300">
                                Available for opportunities
                            </span>
                        </div>

                        <p className="text-blue-400 text-lg mb-4">
                            Hello, I'm
                        </p>

                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
                            Abubakr
                            <span className="block bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
                                Nazarov.
                            </span>
                        </h1>

                        <h2 className="text-2xl md:text-3xl text-gray-300 font-semibold mb-6">
                            Frontend Developer
                        </h2>

                        <p className="text-gray-400 text-lg leading-8 max-w-xl mb-9">
                            I build modern, responsive and user-friendly
                            websites and web applications using React,
                            Next.js and modern frontend technologies.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/projects"
                                className="bg-blue-600 hover:bg-blue-500 px-7 py-4 rounded-xl font-semibold transition hover:-translate-y-1"
                            >
                                Explore My Work →
                            </Link>

                            <Link
                                href="/contact"
                                className="border border-white/20 hover:border-blue-400 px-7 py-4 rounded-xl font-semibold transition hover:-translate-y-1"
                            >
                                Contact Me
                            </Link>
                        </div>

                        <div className="flex gap-8 mt-12">
                            <div>
                                <h3 className="text-3xl font-bold">03+</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Projects
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">10+</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Technologies
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">100%</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Passion
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* PROFILE PHOTO */}

                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-72 h-72 md:w-[400px] md:h-[400px]">

                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-violet-600 rounded-[40px] rotate-6 opacity-70 blur-sm" />

                            <div className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/20 bg-[#111a30]">

                                <Image
                                    src="/images/profile.jpg"
                                    alt="Abubakr Nazarov"
                                    fill
                                    priority
                                    className="object-cover"
                                />

                            </div>

                            <div className="absolute -bottom-6 -left-8 bg-[#111a30] border border-white/10 rounded-2xl px-5 py-4 shadow-xl">
                                <p className="text-sm text-gray-400">
                                    My passion
                                </p>
                                <p className="font-bold text-blue-400">
                                    Building for the web 🚀
                                </p>
                            </div>

                            <div className="absolute -top-6 -right-6 bg-[#111a30] border border-white/10 rounded-2xl p-4">
                                <span className="text-3xl">💻</span>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            {/* SKILLS */}

            <section className="px-6 md:px-16 lg:px-24 py-24 border-t border-white/5">

                <div className="max-w-7xl mx-auto">

                    <p className="text-blue-400 mb-3 font-medium">
                        WHAT I WORK WITH
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-5">
                        My Skills & Technologies
                    </h2>

                    <p className="text-gray-400 mb-12 max-w-xl leading-7">
                        Technologies and tools I use to create
                        modern and functional web applications.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        {skills.map((skill) => (
                            <div
                                key={skill}
                                className="bg-[#111a30] border border-white/10 px-7 py-5 rounded-2xl text-gray-300 hover:border-blue-500 hover:text-blue-400 hover:-translate-y-1 transition duration-300"
                            >
                                {skill}
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* PROJECTS */}

            <section className="px-6 md:px-16 lg:px-24 py-24 bg-[#0b1325]">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-wrap justify-between items-end gap-6 mb-12">

                        <div>
                            <p className="text-blue-400 mb-3">
                                MY PORTFOLIO
                            </p>

                            <h2 className="text-4xl md:text-5xl font-bold">
                                Featured Projects
                            </h2>
                        </div>

                        <Link
                            href="/projects"
                            className="text-blue-400 hover:text-blue-300 transition"
                        >
                            View All Projects →
                        </Link>

                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-[#111a30] border border-white/10 rounded-3xl p-7 hover:border-blue-500/50 hover:-translate-y-2 transition duration-300"
                            >

                                <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-blue-600/30 to-violet-600/30 flex items-center justify-center mb-7">
                                    <span className="text-5xl">💻</span>
                                </div>

                                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 leading-7 mb-7">
                                    {project.description}
                                </p>

                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="text-blue-400 font-semibold hover:text-blue-300 transition"
                                >
                                    View Project →
                                </Link>

                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* BLOG */}

            <section className="px-6 md:px-16 lg:px-24 py-24">

                <div className="max-w-7xl mx-auto">

                    <p className="text-blue-400 mb-3">
                        MY THOUGHTS
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-5">
                        Latest Blog Posts
                    </h2>

                    <p className="text-gray-400 mb-12">
                        Sharing what I learn about frontend development.
                    </p>

                    <Suspense
                        fallback={
                            <div className="text-gray-400">
                                Loading posts...
                            </div>
                        }
                    >
                        <LatestPosts />
                    </Suspense>

                </div>
            </section>

            {/* CONTACT CTA */}

            <section className="px-6 md:px-16 lg:px-24 py-24">

                <div className="max-w-5xl mx-auto text-center bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-blue-500/20 rounded-[35px] px-8 py-16">

                    <p className="text-blue-400 mb-4">
                        HAVE A PROJECT IN MIND?
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Let's Build Something
                        <span className="block text-blue-400">
                            Amazing Together.
                        </span>
                    </h2>

                    <p className="text-gray-400 max-w-xl mx-auto leading-7 mb-9">
                        I'm always interested in learning,
                        creating and working on exciting projects.
                    </p>

                    <Link
                        href="/contact"
                        className="inline-block bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl font-semibold transition hover:-translate-y-1"
                    >
                        Get In Touch →
                    </Link>

                </div>

            </section>

        </main>
    )
}
