"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-neutral-900/80 dark:supports-[backdrop-filter]:bg-neutral-900/60">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          Internet Chrétien
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:underline">Bible</Link>
          <Link href="/quiz" className="hover:underline">Quiz</Link>
          <Link href="/music" className="hover:underline">Musique</Link>
        </nav>
      </div>
    </header>
  );
}
