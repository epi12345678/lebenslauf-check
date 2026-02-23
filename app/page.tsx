import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/ui/Button";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-white font-semibold">{title}</div>
      <div className="mt-2 text-white/70 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_55%)]" />
        <Container>
          <div className="py-16 md:py-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Live MVP auf Vercel – jetzt testen
            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">
              Lebenslauf-Check, der dich{" "}
              <span className="text-white/70">zur Stelle matcht</span>
            </h1>

            <p className="mt-5 max-w-2xl text-white/70 text-base md:text-lg leading-relaxed">
              Füge deinen Lebenslauf und eine Stellenanzeige ein. Du bekommst eine klare Analyse:
              was passt, was fehlt, und wie du ATS-tauglicher wirst. Premium: kompletter Rewrite.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/app">
                <Button className="w-full sm:w-auto">Kostenlos starten</Button>
              </Link>
              <Link href="/#preise">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Preise ansehen
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-white/70">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-white font-semibold">⚡ Schnell</div>
                <div className="mt-1">Analyse in Sekunden.</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-white font-semibold">🧠 Klar</div>
                <div className="mt-1">Konkrete Tipps statt BlaBla.</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-white font-semibold">🔒 Sicher</div>
                <div className="mt-1">API-Key nur als Vercel Env-Var.</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-14 md:py-20">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold">Was du bekommst</h2>
          <p className="mt-3 text-white/70 max-w-2xl">
            Genau die Sachen, die Bewerbungen wirklich verbessern.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card title="Match-Analyse">
              Welche Anforderungen erfüllst du? Wo sind Lücken? Verständlich als Checkliste.
            </Card>
            <Card title="ATS/Keyword-Check">
              Wie du relevante Begriffe sauber einbaust, ohne Keyword-Spam.
            </Card>
            <Card title="Premium Rewrite">
              Ein vollständiger, moderner Lebenslauf-Text passend zur Stelle.
            </Card>
          </div>

          <div className="mt-10">
            <Link href="/app">
              <Button>Jetzt testen</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* PRICING */}
      <section id="preise" className="py-14 md:py-20 border-t border-white/10">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold">Preise</h2>
          <p className="mt-3 text-white/70 max-w-2xl">
            Starte kostenlos. Premium schalten wir frei, sobald Bezahlung final ist.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-white font-semibold">Kostenlos</div>
              <div className="mt-2 text-3xl font-bold">0 €</div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li>✅ Analyse von Lebenslauf + Stellenanzeige</li>
                <li>✅ Verbesserungsvorschläge</li>
                <li>✅ Sofort nutzbar</li>
              </ul>
              <div className="mt-6">
                <Link href="/app">
                  <Button className="w-full">Kostenlos starten</Button>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-white font-semibold">Premium</div>
              <div className="mt-2 text-3xl font-bold">Coming soon</div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li>⭐ Kompletter Rewrite (passend zur Stelle)</li>
                <li>⭐ Struktur/Headline/Profil-Optimierung</li>
                <li>⭐ Optional: Anschreiben-Entwurf</li>
              </ul>
              <div className="mt-6">
                <Button variant="secondary" className="w-full" disabled>
                  Premium bald verfügbar
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-14 md:py-20 border-t border-white/10">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="font-semibold">Muss ich mich registrieren?</div>
              <div className="mt-2 text-white/70 text-sm">
                Für die kostenlose Analyse: nein. Premium später ggf. mit Login/Bezahlung.
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="font-semibold">Sind meine Daten sicher?</div>
              <div className="mt-2 text-white/70 text-sm">
                Der API-Key liegt bei Vercel als Environment Variable. Dein Repo bleibt sauber.
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="font-semibold">Warum /app?</div>
              <div className="mt-2 text-white/70 text-sm">
                Damit die Startseite sauber marketing-/SEO-tauglich bleibt und das Tool getrennt läuft.
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}