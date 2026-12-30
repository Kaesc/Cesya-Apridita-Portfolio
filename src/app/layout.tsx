import type { Metadata } from "next";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Cesya Apridita | Full-Stack Developer & Google Student Ambassador",
  description:
    "Junior Full-Stack Developer, Google Student Ambassador, and Photographer specializing in Next.js, Golang, Laravel, and MySQL. Portfolio featuring healthcare systems, data warehouse platforms, and photography.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#07070d] text-zinc-100 selection:bg-violet-500/30 selection:text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
