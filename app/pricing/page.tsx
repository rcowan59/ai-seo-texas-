import Link from 'next/link';

export const metadata = {
  title: 'Pricing',
  description: 'Professional AI SEO for Texas businesses starting at just $200/month. No long contracts.',
  alternates: {
    canonical: '/pricing',
  },
}

export default function PricingPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Professional AI-powered SEO starting at just $200/month.
        </p>
      </div>
    </div>
  );
}
