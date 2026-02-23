import Container from "@/components/Container";

export default function WiderrufPage() {
  return (
    <Container>
      <div className="py-12 max-w-3xl">
        <h1 className="text-3xl font-bold">Widerrufsbelehrung</h1>

        <div className="mt-6 space-y-6 text-white/70 leading-relaxed">
          <p>
            Diese Seite ist vor allem relevant, wenn du Premium (digitale Inhalte/Dienstleistung)
            gegen Bezahlung anbietest. Bitte rechtlich prüfen.
          </p>

          <section>
            <h2 className="text-white font-semibold">Widerrufsrecht</h2>
            <p className="mt-2">[Text einfügen]</p>
          </section>

          <section>
            <h2 className="text-white font-semibold">Widerrufsformular</h2>
            <p className="mt-2">[Optionales Musterformular]</p>
          </section>
        </div>
      </div>
    </Container>
  );
}