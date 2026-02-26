import { Shield, Terminal, CheckCircle2, ArrowRight, Lock, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ClientPortal() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs mb-8">
          <Lock className="w-3 h-3" />
          <span>CLIENT_PORTAL</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
          Unlimited Access. Uncompromised Security.
        </h1>
        <p className="text-xl text-muted leading-relaxed">
          Subscribe to the I-Devr Code Client Portal for unlimited AI-prompted builds, direct engineering support, and priority access to our security audits.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Tier 1 */}
        <div className="glass-panel p-8 flex flex-col">
          <h3 className="text-2xl font-semibold mb-2">Prototyper</h3>
          <p className="text-sm text-muted mb-6">For solo founders and indie hackers.</p>
          <div className="mb-8">
            <span className="text-4xl font-mono font-bold">$499</span>
            <span className="text-muted">/mo</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            {[
              "Unlimited AI Smart Prompter Builds",
              "Access to all Pre-Built Solutions",
              "Community Support",
              "Standard Security Templates"
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-muted">{feature}</span>
              </li>
            ))}
          </ul>
          <Link to="/checkout?plan=prototyper" className="w-full border border-border px-8 py-4 font-bold hover:bg-surface transition-colors flex items-center justify-center gap-2">
            SUBSCRIBE NOW
          </Link>
        </div>

        {/* Tier 2 */}
        <div className="glass-panel p-8 border-accent/50 bg-accent/5 flex flex-col relative transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-ink px-4 py-1 text-xs font-bold font-mono rounded-full">
            RECOMMENDED
          </div>
          <h3 className="text-2xl font-semibold mb-2">Studio Partner</h3>
          <p className="text-sm text-muted mb-6">For growing startups and agencies.</p>
          <div className="mb-8">
            <span className="text-4xl font-mono font-bold">$2,499</span>
            <span className="text-muted">/mo</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            {[
              "Everything in Prototyper",
              "1 Custom Web/API Build per month",
              "Direct Slack/Teams Channel",
              "Monthly Security Audit",
              "Priority Bug Fixes"
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-paper">{feature}</span>
              </li>
            ))}
          </ul>
          <Link to="/checkout?plan=studio" className="w-full bg-accent text-ink px-8 py-4 font-bold hover:bg-paper transition-colors flex items-center justify-center gap-2">
            SUBSCRIBE NOW <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tier 3 */}
        <div className="glass-panel p-8 flex flex-col">
          <h3 className="text-2xl font-semibold mb-2">Enterprise</h3>
          <p className="text-sm text-muted mb-6">For high-stakes operations.</p>
          <div className="mb-8">
            <span className="text-4xl font-mono font-bold">$9,999</span>
            <span className="text-muted">/mo</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            {[
              "Everything in Studio Partner",
              "Dedicated Senior Engineering Pod",
              "Continuous Red-Team Reviews",
              "SLA Guarantees",
              "On-Premise Deployment Support"
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-muted">{feature}</span>
              </li>
            ))}
          </ul>
          <Link to="/checkout?plan=enterprise" className="w-full border border-border px-8 py-4 font-bold hover:bg-surface transition-colors flex items-center justify-center gap-2">
            CONTACT SALES
          </Link>
        </div>
      </div>

      {/* Portal Features Teaser */}
      <div className="mt-32 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-12 text-center">Inside the Portal</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-panel p-8">
            <Terminal className="w-8 h-8 text-accent mb-6" />
            <h3 className="text-xl font-semibold mb-3">Unlimited A.I. Builds</h3>
            <p className="text-muted text-sm leading-relaxed">
              Subscribers get unrestricted access to the A.I. Smart Prompter. Generate as many architectures, API gateways, and MVP kits as you need, instantly downloadable.
            </p>
          </div>
          <div className="glass-panel p-8">
            <Activity className="w-8 h-8 text-accent mb-6" />
            <h3 className="text-xl font-semibold mb-3">Real-Time Project Tracking</h3>
            <p className="text-muted text-sm leading-relaxed">
              Monitor sprint velocity, view live staging environments, and approve milestones directly from your secure dashboard.
            </p>
          </div>
          <div className="glass-panel p-8">
            <Shield className="w-8 h-8 text-accent mb-6" />
            <h3 className="text-xl font-semibold mb-3">Secure Asset Vault</h3>
            <p className="text-muted text-sm leading-relaxed">
              Exchange API keys, environment variables, and sensitive architecture diagrams through our zero-knowledge encrypted vault.
            </p>
          </div>
          <div className="glass-panel p-8">
            <Lock className="w-8 h-8 text-accent mb-6" />
            <h3 className="text-xl font-semibold mb-3">Direct Engineering Access</h3>
            <p className="text-muted text-sm leading-relaxed">
              Bypass the account managers. Communicate directly with the senior engineers building and securing your infrastructure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
