import { useSearchParams, Link } from 'react-router-dom';
import { Shield, Lock, ArrowRight, CreditCard, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('service');
  const productId = searchParams.get('product');
  const planId = searchParams.get('plan');

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Determine what is being purchased
  let title = "Secure Checkout";
  let amount = "$0.00";
  let description = "Complete your transaction to proceed.";

  if (serviceId) {
    title = `Service Engagement Deposit`;
    amount = "$1,000.00";
    description = "Initial deposit to secure your engineering team and initiate the technical scoping phase. Our lead engineer will contact you within 24 hours.";
  } else if (productId) {
    title = "Product Purchase";
    amount = productId === 'ai-build' ? "$499.00" : "$299.00";
    description = "Purchase access to download the source code and documentation for this build.";
  } else if (planId) {
    title = "Client Portal Subscription";
    amount = planId === 'studio' ? "$2,499.00 / mo" : "$499.00 / mo";
    description = "Subscribe to unlock unlimited AI builds, direct support, and secure project tracking.";
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-8">
          <CheckCircle2 className="w-10 h-10 text-accent" />
        </div>
        <h1 className="text-4xl font-semibold mb-6">Payment Successful</h1>
        <p className="text-xl text-muted mb-12">
          Your transaction has been securely processed. You now have full access.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center font-mono text-sm">
          <Link to="/portal" className="bg-accent text-ink px-8 py-4 font-bold hover:bg-paper transition-colors flex items-center justify-center gap-2">
            ENTER CLIENT PORTAL <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/" className="border border-border px-8 py-4 hover:bg-surface transition-colors">
            RETURN TO HOME
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs mb-8">
          <Lock className="w-3 h-3" />
          <span>SECURE_CHECKOUT</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
          {title}
        </h1>
        <p className="text-xl text-muted leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div className="glass-panel p-8 h-fit">
          <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <span className="text-muted">Item</span>
              <span className="font-mono text-paper">{serviceId || productId || planId || 'Custom Order'}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <span className="text-muted">Subtotal</span>
              <span className="font-mono text-paper">{amount}</span>
            </div>
            <div className="flex justify-between items-center pt-4">
              <span className="font-semibold text-lg">Total Due Today</span>
              <span className="font-mono font-bold text-2xl text-accent">{amount}</span>
            </div>
          </div>
          
          <div className="bg-surface p-4 rounded-lg flex items-start gap-3 mt-8 border border-border">
            <Shield className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p className="text-xs text-muted leading-relaxed">
              Payments are processed securely via Stripe. I-Devr Code LLC does not store your credit card information. By proceeding, you agree to our Terms of Service and NDA.
            </p>
          </div>
        </div>

        {/* Payment Form */}
        <div className="glass-panel p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <CreditCard className="w-6 h-6 text-accent" />
            Payment Details
          </h2>
          <form onSubmit={handlePayment} className="space-y-6">
            <div>
              <label className="block text-sm font-mono text-muted mb-2">EMAIL ADDRESS</label>
              <input 
                type="email" 
                required
                className="w-full bg-ink border border-border rounded-lg p-3 text-paper font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="founder@startup.com"
              />
            </div>
            <div>
              <label className="block text-sm font-mono text-muted mb-2">CARD INFORMATION</label>
              <div className="relative">
                <input 
                  type="text" 
                  required
                  className="w-full bg-ink border border-border rounded-lg p-3 text-paper font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="0000 0000 0000 0000"
                />
                <div className="absolute right-3 top-3 flex gap-2">
                  <div className="w-8 h-5 bg-surface rounded border border-border"></div>
                  <div className="w-8 h-5 bg-surface rounded border border-border"></div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-mono text-muted mb-2">EXPIRY</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-ink border border-border rounded-lg p-3 text-paper font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label className="block text-sm font-mono text-muted mb-2">CVC</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-ink border border-border rounded-lg p-3 text-paper font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="123"
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-paper text-ink px-8 py-4 font-bold hover:bg-accent transition-colors flex items-center justify-center gap-2 mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <span className="animate-pulse">PROCESSING...</span>
              ) : (
                <>PAY {amount} SECURELY <Lock className="w-4 h-4" /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
