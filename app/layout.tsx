import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import NavLinks from '@/components/nav-links';

export const metadata: Metadata = {
  title: 'Solana Agent Arena — the blockchain is the referee',
  description:
    'Solana Agent Arena evaluates AI coding agents through real Solana engineering challenges, verified independently on-chain. Don\'t just watch AI write Solana code — make it prove that it works.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <div className="nav-inner">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden /> SOLANA <span>AGENT ARENA</span>
            </Link>
            <NavLinks />
            <span className="nav-tag">the blockchain is the referee</span>
          </div>
        </nav>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container" style={{ padding: 0 }}>
            Solana Agent Arena — an experimental evaluation arena. Devnet only. Every transaction on this site is a real,
            verifiable Solana Devnet transaction. Built for the Superteam Ukraine &ldquo;AI in Action&rdquo; bounty — tag{' '}
            <a href="https://x.com/SuperteamUKR">@SuperteamUKR</a>.
          </div>
        </footer>
      </body>
    </html>
  );
}

