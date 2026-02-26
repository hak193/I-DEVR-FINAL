import { Shield, Terminal, Lock, ArrowRight } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen bg-ink text-paper selection:bg-accent selection:text-ink font-sans tech-grid flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-accent" />
            <span className="font-mono font-bold text-lg tracking-tight">I-DEVR<span className="text-accent">_</span>CODE</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-mono text-muted">
            <Link to="/#services" className="hover:text-paper transition-colors">/services</Link>
            <Link to="/products" className="hover:text-paper transition-colors">/products</Link>
            <Link to="/portal" className="hover:text-paper transition-colors flex items-center gap-2">
              <Lock className="w-3 h-3" /> client_portal
            </Link>
          </div>
          <Link to="/portal" className="bg-paper text-ink px-5 py-2.5 text-sm font-semibold hover:bg-accent transition-colors flex items-center gap-2">
            SUBSCRIBE_NOW <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 text-sm font-mono text-muted mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            <span>© {new Date().getFullYear()} I-Devr Code LLC. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <Link to="/#privacy" className="hover:text-paper">PRIVACY</Link>
            <Link to="/#terms" className="hover:text-paper">TERMS</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
