import Link from 'next/link';

export const metadata = {
  title: 'How It Works',
  description: 'See how our AI-powered SEO system works in 4 simple steps for Texas businesses.',
  alternates: {
    canonical: '/how-it-works',
  },
}

export default function HowItWorksPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">How It Works</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Our AI-powered SEO system works in 4 simple steps.
        </p>
        
        <div className="mt-12 grid md:grid-cols-4 gap-6">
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
      </div>
    </div>
  );
}
