
import { getPost, getPosts } from "@/app/lib/posts"
import { notFound } from "next/navigation"
import Link from "next/link"


export async function generateStaticParams() {
    const posts = await getPosts()

    return posts.map((post) => ({
        slug: post.slug
    }))
}

export default async function BlogDetails({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params

    const post = await getPost(slug)

    if (!post) {
        notFound()
    }

    return (
        <main className="px-10 py-20 max-w-4xl mx-auto">

            <p className="text-blue-400 mb-4">
                {post.meta.date}
            </p>

            <h1 className="text-4xl font-bold mb-8">
                {post.meta.title}
            </h1>

            <p className="text-gray-400 mb-10">
                {post.meta.description}
            </p>

            <article className="prose prose-invert max-w-none">
                {post.content}
            </article>

            <div className="mt-12">
                <Link href="/blog" className="text-blue-400">
                    ← Back to Blog
                </Link>
            </div>

        </main>
    )
}
