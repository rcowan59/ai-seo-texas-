import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-6xl font-bold tracking-tighter leading-none mb-6">
          AI SEO That Actually Gets Texas Businesses More Customers
        </h1>
        <p className="text-2xl text-gray-600 mb-10">
          Starting at just <span className="font-semibold text-black">$200/month</span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="bg-black text-white px-10 py-4 rounded-2xl text-lg font-semibold hover:bg-gray-800 transition-colors">
            Get My Free AI SEO Audit
          </a>
          <a href="#offer" className="border border-gray-300 hover:bg-gray-50 px-10 py-4 rounded-2xl text-lg font-semibold transition-colors">
            Claim 3 Months Free
          </a>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-gray-50 py-5 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-lg text-gray-600">
            Built by Texans, for Texans. Real AI. Real strategy. Real results.
          </p>
        </div>
      </div>

      {/* The Problem */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold tracking-tight mb-6">
          Traditional SEO is Broken for Most Texas Businesses
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Most small and midsize businesses are stuck paying $1,500–$6,000 per month for slow results and confusing reports.
        </p>
      </section>

      {/* The AI Advantage */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight mb-4">The Smarter Way to Do SEO in Texas</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "3–5x Faster Results", desc: "Our AI moves much faster than traditional methods" },
              { title: "Weekly Transparent Reports", desc: "Clear updates you’ll actually understand" },
              { title: "No Long Contracts", desc: "Cancel anytime. No hidden fees." },
              { title: "Texas-Focused Strategy", desc: "Built specifically for local Texas search" },
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl border border-gray-200">
                <h3 className="font-semibold text-2xl mb-3">{item.title}</h3>
                <p className="text-gray-600 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Getting Started is Easy</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Free SEO Audit", desc: "We analyze your site and show you exactly what’s holding you back" },
            { step: "02", title: "Quick Onboarding", desc: "We set up everything including Google Site Kit & Looker Studio" },
            { step: "03", title: "AI Goes to Work", desc: "Our system optimizes your site 24/7 while you focus on your business" },
            { step: "04", title: "Weekly Reports", desc: "See your progress with clear, easy-to-understand updates" },
          ].map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-3xl p-8">
              <div className="text-5xl font-bold text-gray-200 mb-4">{item.step}</div>
              <h3 className="font-semibold text-2xl mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Special Launch Offer */}
      <section id="offer" className="bg-black text-white py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-block bg-white text-black px-4 py-1 rounded-full text-sm font-semibold mb-6">
            LIMITED TO FIRST 100 CUSTOMERS
          </div>
          
          <h2 className="text-5xl font-bold tracking-tight mb-6">Get Your First 3 Months Completely Free</h2>
          
          <p className="text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
            We’re so confident in our system that we’re offering the first 100 Texas businesses 
            <span className="font-semibold text-white"> 3 months of AI SEO completely free</span>.
          </p>

          <div className="bg-white/10 rounded-3xl p-10 mb-10">
            <p className="text-xl mb-4">After month 3, continue at just</p>
            <div className="text-6xl font-bold">$200<span className="text-3xl font-normal">/month</span></div>
          </div>

          <a href="#contact" className="inline-block bg-white text-black px-14 py-5 rounded-2xl text-xl font-semibold hover:bg-gray-200 transition-colors">
            Claim My 3 Months Free
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="max-w-2xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold tracking-tight mb-6">Ready to Grow Your Business?</h2>
        <p className="text-2xl text-gray-600 mb-10">Get your free AI SEO audit today and see exactly how much potential you’re leaving on the table.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-black text-white px-12 py-5 rounded-2xl text-xl font-semibold hover:bg-gray-800 transition-colors">
            Get My Free AI SEO Audit
          </a>
          <a href="#offer" className="border border-gray-300 hover:bg-gray-50 px-12 py-5 rounded-2xl text-xl font-semibold transition-colors">
            Claim 3 Months Free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>© 2026 AI SEO of Texas. All rights reserved.</p>
          <p className="mt-2 text-sm">Built with ❤️ in Texas</p>
        </div>
      </footer>
    </div>
  );
}
