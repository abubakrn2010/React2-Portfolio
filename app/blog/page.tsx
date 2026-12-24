
import Link from "next/link"
import { Suspense } from "react"
import { getPosts } from "@/app/lib/posts"

async function BlogPosts() {
    const posts = await getPosts()

    return (
        <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
                <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="bg-[#171f35] p-6 rounded-2xl"
                >
                    <p className="text-blue-400 mb-3">
                        {post.date}
                    </p>

                    <h2 className="text-2xl font-bold mb-3">
                        {post.title}
                    </h2>

                    <p className="text-gray-400">
                        {post.description}
                    </p>

                    <p className="text-blue-400 mt-5">
                        Read More →
                    </p>
                </Link>
            ))}
        </div>
    )
}

export default function Blog() {
    return (
        <main className="px-10 py-16">

            <h1 className="text-4xl font-bold mb-10">
                My Blog
            </h1>

            <Suspense fallback={<p className="text-gray-400">Loading blog posts...</p>}>
                <BlogPosts />
            </Suspense>

        </main>
    )
}
