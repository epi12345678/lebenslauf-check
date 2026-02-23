import Container from "@/components/Container";

export default function DatenschutzPage() {
  return (
    <Container>
      <div className="py-12 max-w-3xl">
        <h1 className="text-3xl font-bold">Datenschutzerklärung</h1>

        <div className="mt-6 space-y-6 text-white/70 leading-relaxed">
          <p>
            Diese Datenschutzerklärung informiert über die Verarbeitung personenbezogener Daten
            beim Besuch dieser Website und der Nutzung des Lebenslauf-Checks.
          </p>

          <section>
            <h2 className="text-white font-semibold">1. Verantwortlicher</h2>
            <p className="mt-2">
              [Dein Name / Unternehmen, Anschrift, E-Mail]
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold">2. Hosting</h2>
            <p className="mt-2">
              Das Hosting erfolgt über Vercel. Dabei können technische Daten (z.B. IP-Adresse, Logs)
              verarbeitet werden.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold">3. Nutzung des Tools</h2>
            <p className="mt-2">
              Bei Nutzung des Tools werden die von dir eingegebenen Texte (Lebenslauf/Stellenanzeige)
              zur Verarbeitung an einen KI-Dienst weitergeleitet, um eine Analyse zu erzeugen.
              Bitte füge keine sensiblen Daten ein, die nicht nötig sind.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold">4. Speicherdauer</h2>
            <p className="mt-2">
              [Hier festlegen: Speichert ihr Texte gar nicht? Nur kurz? Logs?]
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold">5. Rechte</h2>
            <p className="mt-2">
              Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit
              und Widerspruch. Außerdem Beschwerderecht bei einer Aufsichtsbehörde.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold">6. Kontakt</h2>
            <p className="mt-2">
              Datenschutz-Anfragen bitte an: [E-Mail]
            </p>
          </section>
        </div>
      </div>
    </Container>
  );
}