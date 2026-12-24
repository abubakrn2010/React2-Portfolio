
import fs from "fs/promises"
import path from "path"
import matter from "gray-matter"
import { compileMDX } from "next-mdx-remote/rsc"

const folder = path.join(process.cwd(), "app/content/blog")

export type Post = {
    slug: string
    title: string
    description: string
    date: string
}

export async function getPosts(): Promise<Post[]> {
    const files = await fs.readdir(folder)

    const posts = await Promise.all(
        files
            .filter((file) => file.endsWith(".mdx"))
            .map(async (file) => {
                const slug = file.replace(".mdx", "")

                const text = await fs.readFile(
                    path.join(folder, file),
                    "utf8"
                )

                const { data } = matter(text)

                return {
                    slug,
                    title: data.title,
                    description: data.description,
                    date: data.date
                }
            })
    )

    return posts.sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPost(slug: string) {
    const file = path.join(folder, `${slug}.mdx`)

    try {
        const text = await fs.readFile(file, "utf8")
        const { data, content } = matter(text)

        const result = await compileMDX({
            source: content
        })

        return {
            meta: {
                slug,
                title: data.title,
                description: data.description,
                date: data.date
            },
            content: result.content
        }
    } catch {
        return null
    }
}
