"use client";

import { useMemo, useState } from "react";
import Container from "@/components/Container";
import Button from "@/components/ui/Button";

type AnalyzeResult = {
  ok: boolean;
  result?: string;
  error?: string;
};

export default function AppPage() {
  const [cv, setCv] = useState("");
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [out, setOut] = useState<string>("");

  const canAnalyze = useMemo(() => cv.trim().length > 30 && job.trim().length > 30, [cv, job]);

  async function analyze() {
    setLoading(true);
    setOut("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cv, job }),
      });

      const data = (await res.json()) as AnalyzeResult;

      if (!res.ok || !data.ok) {
        setOut(data.error || "Fehler: Analyse fehlgeschlagen.");
      } else {
        setOut(data.result || "");
      }
    } catch (e: any) {
      setOut("Fehler: Netzwerk/Server nicht erreichbar.");
    } finally {
      setLoading(false);
    }
  }

  function clearAll() {
    setCv("");
    setJob("");
    setOut("");
  }

  return (
    <Container>
      <div className="py-10 md:py-14">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Lebenslauf-Check (MVP)</h1>
          <p className="text-white/70">
            Füge Lebenslauf + Stellenanzeige ein. Kostenlos: Analyse. Premium: kompletter Rewrite (kommt bald).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-white font-semibold">Lebenslauf (Text)</div>
            <textarea
              className="mt-3 h-64 w-full resize-none rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-white/90 outline-none focus:ring-2 focus:ring-white/20"
              placeholder="Hier Lebenslauf einfügen..."
              value={cv}
              onChange={(e) => setCv(e.target.value)}
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-white font-semibold">Stellenanzeige (Text)</div>
            <textarea
              className="mt-3 h-64 w-full resize-none rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-white/90 outline-none focus:ring-2 focus:ring-white/20"
              placeholder="Hier Stellenanzeige einfügen..."
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col md:flex-row gap-3">
          <Button onClick={analyze} disabled={!canAnalyze || loading}>
            {loading ? "Analysiere..." : "Analyse starten"}
          </Button>

          <Button variant="secondary" disabled>
            Lebenslauf komplett optimieren (Premium)
          </Button>

          <Button variant="ghost" onClick={clearAll}>
            Leeren
          </Button>

          {!canAnalyze && (
            <div className="text-xs text-white/50 md:ml-auto self-center">
              Tipp: Mindestens ca. 2–3 Sätze in beiden Feldern einfügen.
            </div>
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-white font-semibold">Ergebnis</div>
          <div className="mt-3">
            {out ? (
              <pre className="whitespace-pre-wrap break-words text-sm text-white/80 leading-relaxed">
                {out}
              </pre>
            ) : (
              <div className="text-sm text-white/60">Noch kein Ergebnis. Starte eine Analyse.</div>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}