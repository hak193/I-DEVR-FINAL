import { useParams, Link } from 'react-router-dom';
import { Shield, CheckCircle2, ArrowRight, Lock } from 'lucide-react';
import { servicesData } from './Home';

export default function ServiceDetail() {
  const { id } = useParams();
  const service = servicesData.find(s => s.id === id);

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-4xl font-semibold mb-6">Service Not Found</h1>
        <Link to="/" className="text-accent hover:underline">Return to Home</Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs mb-8">
            <Icon className="w-3 h-3" />
            <span>SERVICE.DETAILS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
            {service.title}
          </h1>
          <p className="text-xl text-muted leading-relaxed mb-12">
            {service.desc}
          </p>

          <div className="space-y-6 mb-12">
            <h3 className="text-xl font-semibold">What's Included:</h3>
            {[
              "Dedicated Senior Engineering Team",
              "Red-Team Security Review",
              "Comprehensive Documentation",
              "30-Day Post-Launch Support",
              "Full Source Code Ownership"
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-muted">{feature}</span>
              </div>
            ))}
          </div>

          <div className="glass-panel p-6 border-accent/30">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">Secure Engagement</h3>
            </div>
            <p className="text-sm text-muted mb-4">
              To protect our clients and maintain our high standards, we require an initial deposit before disclosing direct contact information and initiating the technical scoping phase.
            </p>
            <div className="flex items-center justify-between mb-6">
              <span className="text-muted">Starting at</span>
              <span className="text-2xl font-mono font-bold text-paper">{service.price}</span>
            </div>
            <Link to={`/checkout?service=${service.id}`} className="w-full bg-accent text-ink px-8 py-4 font-bold hover:bg-paper transition-colors flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" /> INITIATE ENGAGEMENT & PAY
            </Link>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-semibold mb-6">Client Reviews</h3>
          {[
            { quote: "I-Devr Code transformed our legacy infrastructure. Their security-first approach gave our board complete peace of mind.", author: "CTO, FinTech Startup" },
            { quote: "The technical due diligence they provided saved us from a disastrous acquisition. Worth every penny.", author: "Partner, VC Firm" },
            { quote: "Flawless execution. The API integration was seamless and their documentation is the best I've seen.", author: "VP Engineering, Enterprise SaaS" }
          ].map((review, i) => (
            <div key={i} className="glass-panel p-8">
              <p className="text-lg italic text-muted mb-6">"{review.quote}"</p>
              <div className="font-mono text-sm text-accent">— {review.author}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
