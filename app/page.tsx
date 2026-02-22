"use client";

import { useMemo, useState } from "react";

type AnalyzeResult = {
  mode: "analyze";
  ats_score?: number;
  fehlende_keywords?: string[];
  verbesserungen?: string[];
  optimierte_bullets?: { alt: string; neu: string }[];
  kurzes_profil?: string;
  error?: string;
  details?: string;
};

type RewriteResult = {
  mode: "rewrite";
  rewritten_cv?: string;
  error?: string;
  details?: string;
};

type ApiResult = AnalyzeResult | RewriteResult;

export default function Home() {
  const [cvText, setCvText] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState<"analyze" | "rewrite" | null>(null);
  const [result, setResult] = useState<ApiResult | null>(null);

  const canRun = useMemo(() => cvText.trim().length > 0 && jobText.trim().length > 0, [cvText, jobText]);

  async function callApi(mode: "analyze" | "rewrite") {
    setLoading(mode);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText, jobText, mode }),
      });

      const data = (await res.json()) as ApiResult;

      if (!res.ok) {
        setResult({ mode, error: (data as any)?.error ?? "Fehler", details: (data as any)?.details } as any);
        return;
      }

      setResult(data);
    } catch (e: any) {
      setResult({ mode, error: "Netzwerkfehler", details: String(e?.message ?? e) } as any);
    } finally {
      setLoading(null);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold">Lebenslauf-Check (MVP)</h1>
          <p className="mt-2 text-zinc-300">
            Füge Lebenslauf + Stellenanzeige ein. Kostenlos: Analyse. Premium: kompletter Rewrite.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
            <label className="text-sm font-medium text-zinc-200">Lebenslauf (Text)</label>
            <textarea
              className="mt-2 h-64 w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm outline-none focus:border-zinc-600"
              placeholder="Hier Lebenslauf einfügen…"
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
            />
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
            <label className="text-sm font-medium text-zinc-200">Stellenanzeige (Text)</label>
            <textarea
              className="mt-2 h-64 w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm outline-none focus:border-zinc-600"
              placeholder="Hier Stellenanzeige einfügen…"
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => callApi("analyze")}
            disabled={!canRun || loading !== null}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-zinc-900 disabled:opacity-50"
          >
            {loading === "analyze" ? "Analysiere…" : "Analyse starten"}
          </button>

          <button
            onClick={() => callApi("rewrite")}
            disabled={!canRun || loading !== null}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-100 disabled:opacity-50"
          >
            {loading === "rewrite" ? "Optimiere…" : "Lebenslauf komplett optimieren (Premium)"}
          </button>

          <button
            onClick={() => {
              setCvText("");
              setJobText("");
              setResult(null);
            }}
            className="rounded-lg border border-zinc-800 bg-transparent px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-900"
          >
            Leeren
          </button>
        </div>

        <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
          <h2 className="text-lg font-semibold">Ergebnis</h2>

          {!result && <p className="mt-2 text-sm text-zinc-300">Noch kein Ergebnis. Starte eine Analyse.</p>}

          {result?.error && (
            <div className="mt-3 rounded-lg border border-red-900/50 bg-red-950/40 p-3 text-sm">
              <div className="font-semibold">Fehler: {result.error}</div>
              {result.details && <div className="mt-1 text-zinc-200">{result.details}</div>}
            </div>
          )}

          {result && !result.error && result.mode === "analyze" && (
            <div className="mt-4 space-y-6">
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-3">
                <div className="text-sm text-zinc-300">ATS Score</div>
                <div className="text-2xl font-bold">{result.ats_score ?? "-"}</div>
              </div>

              <section>
                <h3 className="text-sm font-semibold text-zinc-200">Fehlende Keywords</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                  {(result.fehlende_keywords ?? []).map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-zinc-200">Verbesserungen</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                  {(result.verbesserungen ?? []).map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-zinc-200">Optimierte Bulletpoints</h3>
                <div className="mt-2 space-y-3">
                  {(result.optimierte_bullets ?? []).map((b, i) => (
                    <div key={i} className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm">
                      <div className="text-zinc-400">
                        <span className="font-semibold text-zinc-200">Alt:</span> {b.alt}
                      </div>
                      <div className="mt-2">
                        <span className="font-semibold text-zinc-200">Neu:</span> {b.neu}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-zinc-200">Kurzprofil</h3>
                <p className="mt-2 text-sm text-zinc-300">{result.kurzes_profil}</p>
              </section>
            </div>
          )}

          {result && !result.error && result.mode === "rewrite" && (
            <div className="mt-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-zinc-200">ATS-optimierter Lebenslauf (Rewrite)</div>
                <button
                  onClick={() => {
                    if (result.rewritten_cv) navigator.clipboard.writeText(result.rewritten_cv);
                  }}
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
                >
                  Copy
                </button>
              </div>

              <pre className="whitespace-pre-wrap rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200">
                {result.rewritten_cv ?? ""}
              </pre>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}