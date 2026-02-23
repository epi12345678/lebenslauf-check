import Container from "@/components/Container";

export default function ImpressumPage() {
  return (
    <Container>
      <div className="py-12 max-w-3xl">
        <h1 className="text-3xl font-bold">Impressum</h1>
        <p className="mt-6 text-white/70">
          <strong>Angaben gemäß § 5 TMG</strong>
        </p>

        <div className="mt-4 space-y-3 text-white/70">
          <p>
            <strong>Betreiber:</strong><br />
            [Dein Name / Unternehmen]<br />
            [Straße Hausnr.]<br />
            [PLZ Ort]<br />
            [Land]
          </p>

          <p>
            <strong>Kontakt:</strong><br />
            E-Mail: [info@...]<br />
            Telefon: [optional]
          </p>

          <p>
            <strong>Umsatzsteuer-ID:</strong><br />
            [falls vorhanden]
          </p>

          <p>
            <strong>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:</strong><br />
            [Name, Anschrift]
          </p>
        </div>
      </div>
    </Container>
  );
}