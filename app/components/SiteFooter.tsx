import Link from "next/link";
import Container from "./Container";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <Container>
        <div className="py-10 text-sm text-white/70">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-white font-semibold">lebenslauf-checker.de</div>
              <div className="mt-1 text-white/60">
                Lebenslauf-Check & Stellenanzeigen-Matching (MVP)
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Link className="hover:text-white" href="/impressum">Impressum</Link>
              <Link className="hover:text-white" href="/datenschutz">Datenschutz</Link>
              <Link className="hover:text-white" href="/agb">AGB</Link>
              <Link className="hover:text-white" href="/widerruf">Widerruf</Link>
              <Link className="hover:text-white" href="/app">Tool</Link>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-white/50">
            © {new Date().getFullYear()} lebenslauf-checker.de – Alle Rechte vorbehalten.
          </div>
        </div>
      </Container>
    </footer>
  );
}