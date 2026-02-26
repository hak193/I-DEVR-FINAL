import { Shield, Terminal, Cpu, ArrowRight, Server, Code2, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const servicesData = [
  { id: "custom-web", title: "Custom Web Applications", desc: "Secure, high-performance platforms tailored to complex business logic.", icon: Code2, price: "$5,000" },
  { id: "secure-api", title: "Secure API Integration", desc: "Connecting disparate enterprise systems with zero-trust architecture.", icon: Server, price: "$3,500" },
  { id: "cloud-devops", title: "Cloud & DevOps", desc: "CI/CD implementation, infrastructure as code, and continuous observability.", icon: Cpu, price: "$4,000" },
  { id: "automation", title: "Automation Engineering", desc: "Eliminating manual overhead through robust, error-resistant pipelines.", icon: Activity, price: "$2,500" },
  { id: "red-team", title: "Red-Team Reviews", desc: "Offensive security assessments to identify vulnerabilities before deployment.", icon: Shield, price: "$6,000" },
  { id: "due-diligence", title: "Technical Due Diligence", desc: "Comprehensive codebase and architecture audits for M&A or investment.", icon: Terminal, price: "$8,000" }
];

export default function Home() {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs mb-8">
            <Activity className="w-3 h-3" />
            <span>SYSTEM.STATUS: SECURE_AND_OPERATIONAL</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-8">
            Secure, Scalable Engineering for <span className="text-muted">High-Stakes Operations.</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mb-12 leading-relaxed">
            I-Devr Code LLC is a boutique, red-team informed development studio. We build custom applications, automate complex workflows, and harden infrastructure for organizations that cannot afford to fail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 font-mono text-sm">
            <Link to="/portal" className="bg-accent text-ink px-8 py-4 font-bold hover:bg-paper transition-colors flex items-center justify-center gap-2">
              SUBSCRIBE TO PORTAL <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/products" className="border border-border px-8 py-4 hover:bg-surface transition-colors flex items-center justify-center gap-2">
              <Terminal className="w-4 h-4" /> A.I. SMART PROMPTER
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="border-y border-border bg-surface/30 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 text-muted font-mono text-sm">
            <Shield className="w-5 h-5 text-accent" />
            <span>SECURITY-MINDED</span>
          </div>
          <div className="flex items-center gap-3 text-muted font-mono text-sm">
            <Terminal className="w-5 h-5 text-accent" />
            <span>RED-TEAM INFORMED</span>
          </div>
          <div className="flex items-center gap-3 text-muted font-mono text-sm">
            <Code2 className="w-5 h-5 text-accent" />
            <span>FULL-STACK EXPERTISE</span>
          </div>
          <div className="flex items-center gap-3 text-muted font-mono text-sm">
            <Server className="w-5 h-5 text-accent" />
            <span>CLOUD NATIVE</span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-32">
        <div className="mb-16">
          <h2 className="text-3xl font-semibold mb-4">Core Capabilities</h2>
          <p className="text-muted max-w-2xl">Precision engineering across the modern stack, delivered with a zero-trust mindset.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, i) => (
            <Link to={`/services/${service.id}`} key={i} className="glass-panel p-8 hover:border-accent/50 transition-colors group cursor-pointer block">
              <service.icon className="w-8 h-8 text-muted group-hover:text-accent transition-colors mb-6" />
              <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-6">{service.desc}</p>
              <div className="flex items-center justify-between text-sm font-mono text-accent">
                <span>VIEW DETAILS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="border-y border-border bg-surface/50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-semibold mb-4">Engagement Protocol</h2>
            <p className="text-muted max-w-2xl">A structured, transparent methodology from discovery to deployment.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery & Threat Model", desc: "Deep dive into business requirements and security constraints." },
              { step: "02", title: "Architecture Design", desc: "System blueprinting, API contracts, and infrastructure planning." },
              { step: "03", title: "Iterative Build", desc: "Agile execution with continuous integration and security scanning." },
              { step: "04", title: "Harden & Handover", desc: "Penetration testing, documentation, and secure deployment." }
            ].map((phase, i) => (
              <div key={i} className="relative">
                <div className="font-mono text-4xl text-border font-bold mb-4">{phase.step}</div>
                <h3 className="text-lg font-semibold mb-2">{phase.title}</h3>
                <p className="text-sm text-muted">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-32 text-center">
        <h2 className="text-4xl font-semibold mb-6">Ready to harden your infrastructure?</h2>
        <p className="text-xl text-muted mb-10">
          Partner with a studio that treats your security and scalability as a baseline, not an afterthought.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center font-mono text-sm">
          <Link to="/portal" className="bg-paper text-ink px-8 py-4 font-bold hover:bg-accent transition-colors">
            SUBSCRIBE & GET STARTED
          </Link>
          <Link to="/products" className="border border-border px-8 py-4 hover:bg-surface transition-colors">
            TRY A.I. SMART PROMPTER
          </Link>
        </div>
      </section>
    </div>
  );
}
