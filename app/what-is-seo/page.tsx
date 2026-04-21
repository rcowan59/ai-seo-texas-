import { notFound } from 'next/navigation';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';

interface PageData {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  content: any;
  seoTitle: string;
  metaDescription: string;
}

async function getPage() {
  const res = await fetch(
    'http://204.168.244.39:1337/api/pages?filters[slug][$eq]=what-is-seo&populate=*',
    { 
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
      }
    }
  );

  if (!res.ok) {
    return null;
  }

  const data = await res.json();
  return data.data?.[0] as PageData || null;
}

export async function generateMetadata() {
  const page = await getPage();
  
  if (!page) return {
    title: 'What is SEO? | AI SEO of Texas',
    description: 'Learn what SEO is and how AI-powered strategies help Texas businesses rank higher.',
  };

  return {
    title: page.seoTitle || 'What is SEO? | AI SEO of Texas',
    description: page.metaDescription || 'Learn what SEO is and how AI-powered strategies help Texas businesses rank higher on Google and get more local customers.',
    alternates: {
      canonical: '/what-is-seo',
    },
  };
}

export default async function WhatIsSEOPage() {
  const page = await getPage();

  if (!page) {
    notFound();
  }

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            {page.title}
          </h1>
          <div className="h-1 w-20 bg-black mx-auto"></div>
        </div>

        <div className="prose prose-lg max-w-none prose-headings:font-semibold prose-p:text-[17px] prose-p:leading-[1.8] prose-li:my-3">
          {page.content ? (
            <BlocksRenderer content={page.content} />
          ) : (
            <p className="text-gray-400">Content is currently being updated in the backend...</p>
          )}
        </div>
      </div>
    </div>
  );
}
