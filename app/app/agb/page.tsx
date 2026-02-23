import Container from "@/components/Container";

export default function AgbPage() {
  return (
    <Container>
      <div className="py-12 max-w-3xl">
        <h1 className="text-3xl font-bold">Allgemeine Geschäftsbedingungen (AGB)</h1>

        <div className="mt-6 space-y-6 text-white/70 leading-relaxed">
          <p>
            <strong>Hinweis:</strong> Das sind Platzhalter-AGB. Für rechtssichere AGB (insb. Premium/Bezahlung)
            empfiehlt sich eine juristische Prüfung.
          </p>

          <section>
            <h2 className="text-white font-semibold">1. Geltungsbereich</h2>
            <p className="mt-2">[Regelt Nutzung des Tools, kostenlos/premium]</p>
          </section>

          <section>
            <h2 className="text-white font-semibold">2. Leistungen</h2>
            <p className="mt-2">[Analyse, Hinweise, Premium-Rewrite sobald verfügbar]</p>
          </section>

          <section>
            <h2 className="text-white font-semibold">3. Haftung</h2>
            <p className="mt-2">
              Ergebnisse sind Hinweise und ersetzen keine professionelle Beratung. Keine Garantie
              für Bewerbungserfolg.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold">4. Zahlung (Premium)</h2>
            <p className="mt-2">[Preis, Abrechnung, Laufzeit, Rückerstattung]</p>
          </section>
        </div>
      </div>
    </Container>
  );
}