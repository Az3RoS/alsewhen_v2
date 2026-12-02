import Link from "next/link";

export function BrandMark() {
  // A line that splits in two: history and your fork.
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 3v18" stroke="var(--history)" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 9c0 5 4 6 8 6s8 1 8 6" stroke="var(--fork)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="4" cy="9" r="2.5" fill="var(--fork)" />
    </svg>
  );
}

export function TopBar() {
  return (
    <header className="topbar">
      <div className="wrap">
        <Link href="/" className="brand">
          <BrandMark />
          World Seeds
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/#worlds">Worlds</Link>
          <Link href="/#how">How it works</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>World Seeds · history you can fork</span>
        <nav aria-label="Footer">
          <a href="#">Content policy</a>
          <a href="#">Remove my entry</a>
          <a href="#">RSS</a>
        </nav>
      </div>
    </footer>
  );
}
