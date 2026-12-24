
// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import Link from "next/link";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "BellaResto | Restaurant",
//   description: "Enjoy delicious food and wonderful moments at BellaResto.",
// };

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col">
//     <Link href={'/'}>home</Link>
//     <Link href={'/about'}>about</Link>
//         {children}
   
//       </body>
//     </html>
//   );
// }



import "./globals.css"
import Link from "next/link"

export const metadata = {
    title: "Abubakr | Frontend Developer",
    description: "My personal developer portfolio"
}

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className="bg-[#0b1020] text-white">

                <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800">
                    <Link href="/" className="text-2xl font-bold">
                        Abubakr.
                    </Link>

                    <div className="flex gap-6 text-gray-300">
                        <Link href="/">Home</Link>
                        <Link href="/about">About</Link>
                        <Link href="/projects">Projects</Link>
                        <Link href="/blog">Blog</Link>
                        <Link href="/contact">Contact</Link>
                    </div>
                </nav>

                {children}

                <footer className="text-center py-10 text-gray-500 border-t border-gray-800 mt-20">
                    © 2026 Abubakr. All rights reserved.
                </footer>

            </body>
        </html>
    )
}
