import Link from "next/link";
import Container from "./Container";
import Button from "./ui/Button";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-white/10 grid place-items-center border border-white/10">
              <span className="text-white font-bold">LC</span>
            </div>
            <span className="text-white font-semibold tracking-tight">
              lebenslauf-checker.de
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <Link className="hover:text-white" href="/#features">Features</Link>
            <Link className="hover:text-white" href="/#preise">Preise</Link>
            <Link className="hover:text-white" href="/#faq">FAQ</Link>
            <Link className="hover:text-white" href="/datenschutz">Datenschutz</Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/app">
              <Button>Kostenlos starten</Button>
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}