export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Accessibility Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Voice-Guided Code Navigation<br />
          <span className="text-[#58a6ff]">for Visually Impaired Developers</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          A VS Code extension with voice command processing, screen reader optimization, and intelligent code navigation — so you can code without barriers.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
          aria-label="Get started with Code Navigator for $19 per month"
        >
          Get Started — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works with VS Code 1.75+.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16" aria-label="Key features">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            ["Voice Commands", "Navigate files, functions, and errors hands-free."],
            ["Screen Reader Ready", "Fully optimized ARIA labels and live regions."],
            ["Smart Analysis", "AI-powered code summaries read aloud on demand."]
          ].map(([title, desc]) => (
            <li key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-[#58a6ff] font-semibold mb-1">{title}</p>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading" className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-2 mb-8 text-sm text-[#c9d1d9]">
            {[
              "Full voice command suite",
              "Screen reader optimizations",
              "AI code summaries",
              "Priority support",
              "All future updates"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold" aria-hidden="true">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
            aria-label="Subscribe to Code Navigator Pro for $19 per month"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <dl className="space-y-6">
          {[
            [
              "Which screen readers are supported?",
              "Code Navigator works with NVDA, JAWS, and VoiceOver out of the box, with full ARIA live region support."
            ],
            [
              "Do I need a microphone for voice commands?",
              "Yes, any standard microphone works. Voice processing happens locally for privacy — no audio is sent to our servers."
            ],
            [
              "Can I cancel my subscription anytime?",
              "Absolutely. Cancel from your account dashboard at any time with no fees or lock-in."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <dt className="font-semibold text-white mb-2">{q}</dt>
              <dd className="text-sm text-[#8b949e]">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} Code Navigator. Built for accessibility.
      </footer>
    </main>
  );
}
