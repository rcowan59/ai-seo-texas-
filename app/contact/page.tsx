import Link from 'next/link';

export const metadata = {
  title: 'Contact',
  description: 'Get your free AI SEO audit or start for $200/month. Contact AI SEO of Texas today.',
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">Let’s Grow Your Business Together</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get your free AI SEO audit or start for $200/month.
        </p>
      </div>
    </div>
  );
}
