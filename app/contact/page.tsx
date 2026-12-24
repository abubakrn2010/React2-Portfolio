
export default function Contact() {
    return (
        <main className="px-10 py-20 max-w-3xl mx-auto">

            <h1 className="text-4xl font-bold mb-8">
                Contact Me
            </h1>

            <p className="text-gray-400 mb-8">
                Want to work together? Feel free to contact me.
            </p>

            <div className="flex flex-col gap-5">

                <a
                    href="https://github.com/abubakrn2010"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400"
                >
                    GitHub →
                </a>

                <a
                    href="mailto:your-email@example.com"
                    className="text-blue-400"
                >
                    Email →
                </a>

            </div>

        </main>
    )
}
