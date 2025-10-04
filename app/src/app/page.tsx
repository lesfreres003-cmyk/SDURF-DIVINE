"use client";

import { useEffect, useState } from "react";

type Verse = { id: number; ref: string; text: string; version: string };

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const run = async () => {
      const q = query.trim();
      if (!q) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setResults(data.results ?? []);
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(run, 250);
    return () => {
      controller.abort();
      clearTimeout(t);
    };
  }, [query]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Recherche biblique</h1>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tapez un mot-clé (ex: amour, paix)"
          className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950 dark:border-neutral-800"
        />
      </div>

      {loading && <p className="text-sm text-neutral-500">Recherche…</p>}

      <ul className="space-y-3">
        {results.map((v) => (
          <li key={v.id} className="rounded-md border p-3 text-sm dark:border-neutral-800">
            <div className="font-medium">{v.ref} · {v.version}</div>
            <p className="mt-1 text-neutral-700 dark:text-neutral-300">{v.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
