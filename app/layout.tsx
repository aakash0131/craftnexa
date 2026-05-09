import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "CraftNexa — Your Imagination Our Creation",
    description:
        "CraftNexa is a full-service agency offering UI/UX design, web & app development, digital marketing, 3D design, and production services.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${inter.className} bg-bg-dark text-white antialiased`}>
                {children}
            </body>
        </html>
    );
}
