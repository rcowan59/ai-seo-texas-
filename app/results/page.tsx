import Link from 'next/link';

export const metadata = {
  title: 'Results',
  description: 'See real results from Texas businesses using AI SEO of Texas.',
  alternates: {
    canonical: '/results',
  },
}

export default function ResultsPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">Real Results for Texas Businesses</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          See how our clients are growing with AI-powered SEO.
        </p>
      </div>
    </div>
  );
}
