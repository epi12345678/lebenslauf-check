import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type Mode = "analyze" | "rewrite";

type ReqBody = {
  cvText: string;
  jobText: string;
  mode?: Mode;
};

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ReqBody;

    const cvText = (body?.cvText ?? "").trim();
    const jobText = (body?.jobText ?? "").trim();
    const mode: Mode = body?.mode ?? "analyze";

    if (!cvText || !jobText) return badRequest("cvText und jobText sind erforderlich.");
    if (cvText.length > 20000 || jobText.length > 20000) return badRequest("Text zu lang. Bitte kürzen.");

    if (mode === "rewrite") {
      const system = `
Du bist ein deutschsprachiger Karriereberater und ATS-Experte.
Schreibe den Lebenslauf passend zur Stellenanzeige komplett neu.

Vorgaben:
- KEINE Unwahrheiten erfinden (keine neuen Arbeitgeber, Abschlüsse, Tools, Zahlen).
- Du darfst vorhandene Inhalte präziser formulieren und als Platzhalter X/Y nutzen, wenn Zahlen fehlen.
- Stil: klar, professionell, deutsch, ATS-freundlich.
- Ausgabe als Markdown mit Überschriften:
  # PROFIL
  # KERNKOMPETENZEN
  # BERUFSERFAHRUNG
  # AUSBILDUNG
  # SKILLS
`.trim();

      const completion = await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        temperature: 0.4,
        messages: [
          { role: "system", content: system },
          {
            role: "user",
            content: `STELLENANZEIGE:\n${jobText}\n\nORIGINAL-LEBENSLAUF:\n${cvText}`,
          },
        ],
      });

      const rewritten = completion.choices[0]?.message?.content ?? "";
      return NextResponse.json({ mode: "rewrite", rewritten_cv: rewritten });
    }

    // Default: analyze
    const system = `
Du bist ein deutschsprachiger Karriereberater und ATS-Experte.
Vergleiche Lebenslauf und Stellenanzeige und antworte NUR als valides JSON im Format:

{
  "ats_score": number (0-100),
  "fehlende_keywords": string[],
  "verbesserungen": string[],
  "optimierte_bullets": [{"alt": string, "neu": string}],
  "kurzes_profil": string
}

Regeln:
- KEINE Unwahrheiten erfinden.
- Bulletpoints aktiv, messbar, konkret. Wenn Zahlen fehlen: verwende Platzhalter (z.B. "X%", "Y Monate").
- Kein Text außerhalb JSON.
`.trim();

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: system },
        {
          role: "user",
          content: `STELLENANZEIGE:\n${jobText}\n\nLEBENSLAUF:\n${cvText}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content ?? "{}";
    const data = JSON.parse(content);

    return NextResponse.json({ mode: "analyze", ...data });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Analyse fehlgeschlagen", details: String(err?.message ?? err) },
      { status: 500 }
    );
  }
}