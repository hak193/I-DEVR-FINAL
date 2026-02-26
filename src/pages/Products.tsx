import { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Products() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{ title: string, desc: string, price: string } | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;
    
    setIsGenerating(true);
    setGeneratedResult(null);

    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedResult({
        title: "Custom AI-Generated Build",
        desc: `A robust, secure implementation based on: "${prompt}". Includes source code, deployment scripts, and basic documentation.`,
        price: "$499"
      });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs mb-8">
          <Cpu className="w-3 h-3" />
          <span>A.I. SMART PROMPTER</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
          Generate Generic Builds Instantly.
        </h1>
        <p className="text-xl text-muted leading-relaxed">
          Describe what you need. Our AI Smart Prompter will architect and build a generic, secure version of your request. Pay only when you're ready to download the source.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Prompter Interface */}
        <div className="glass-panel p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <Terminal className="w-6 h-6 text-accent" />
            Input Parameters
          </h2>
          <form onSubmit={handleGenerate}>
            <textarea 
              className="w-full h-48 bg-ink border border-border rounded-lg p-4 text-paper font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors resize-none mb-6"
              placeholder="e.g., A secure REST API for managing user authentication with JWT, rate limiting, and PostgreSQL integration..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={isGenerating || !prompt}
              className="w-full bg-paper text-ink px-8 py-4 font-bold hover:bg-accent transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <span className="animate-pulse">GENERATING ARCHITECTURE...</span>
              ) : (
                <>EXECUTE BUILD <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          {generatedResult && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 border-t border-border pt-8"
            >
              <div className="flex items-center gap-2 text-accent font-mono text-sm mb-4">
                <CheckCircle2 className="w-4 h-4" />
                <span>BUILD_COMPLETE</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{generatedResult.title}</h3>
              <p className="text-muted text-sm mb-6">{generatedResult.desc}</p>
              
              <div className="glass-panel p-6 border-accent/30 bg-accent/5">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-muted">Download Source Code</span>
                  <span className="text-2xl font-mono font-bold text-paper">{generatedResult.price}</span>
                </div>
                <Link to="/checkout?product=ai-build" className="w-full bg-accent text-ink px-8 py-4 font-bold hover:bg-paper transition-colors flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" /> UNLOCK & DOWNLOAD
                </Link>
                <p className="text-xs text-center text-muted mt-4">
                  Want unlimited access? <Link to="/portal" className="text-accent hover:underline">Subscribe to Client Portal</Link>
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Recommended Products */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Recommended Pre-Built Solutions</h2>
          <div className="space-y-6">
            {[
              { id: "mvp-kit", title: "SaaS MVP Starter Kit", desc: "Next.js, Tailwind, Prisma, Stripe, and NextAuth pre-configured with security best practices.", price: "$299" },
              { id: "api-gateway", title: "Secure API Gateway", desc: "Node.js/Express gateway with rate limiting, IP blocking, and JWT validation.", price: "$199" },
              { id: "admin-panel", title: "Internal Admin Dashboard", desc: "React-based admin panel with RBAC, data tables, and charting components.", price: "$249" }
            ].map((product, i) => (
              <div key={i} className="glass-panel p-6 hover:border-accent/30 transition-colors">
                <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
                <p className="text-sm text-muted mb-6">{product.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-accent">{product.price}</span>
                  <Link to={`/checkout?product=${product.id}`} className="text-sm font-mono hover:text-accent transition-colors flex items-center gap-2">
                    PURCHASE <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
