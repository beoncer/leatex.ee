import { createClient } from '@supabase/supabase-js';
import { Metadata } from 'next';

// Create a server-side Supabase client for SEO functions
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export interface SEOMetadata {
  title?: string;
  description?: string;
  keywords?: string;
}

export async function getPageSEO(pageSlug: string): Promise<SEOMetadata> {
  try {
    console.log(`Fetching SEO data for page: ${pageSlug}`);
    console.log(`Supabase URL: ${supabaseUrl}`);
    console.log(`Supabase Service Key: ${supabaseServiceKey ? 'Present' : 'Missing'}`);
    
    // First, let's try to get all records to see what's in the table
    const { data: allData, error: allError } = await supabase
      .from('seo_metadata')
      .select('*');
    
    console.log('All SEO data:', allData);
    console.log('All SEO error:', allError);
    
    // Let's also try a different approach - check if the table exists
    const { data: tableCheck, error: tableError } = await supabase
      .from('seo_metadata')
      .select('count')
      .limit(1);
    
    console.log('Table check:', tableCheck);
    console.log('Table error:', tableError);
    
    // Now try the specific query
    const { data, error } = await supabase
      .from('seo_metadata')
      .select('title, description, keywords')
      .eq('page', pageSlug)
      .single();

    if (error) {
      console.log(`Error fetching SEO data for page: ${pageSlug}`, error);
      return {};
    }

    console.log(`SEO data found for ${pageSlug}:`, data);
    return data || {};
  } catch (error) {
    console.log(`Error fetching SEO data for ${pageSlug}:`, error);
    return {};
  }
}

export async function generatePageMetadata(pageSlug: string): Promise<Metadata> {
  const seoData = await getPageSEO(pageSlug);
  
  console.log('generatePageMetadata - seoData received:', seoData);
  console.log('generatePageMetadata - seoData.title:', seoData.title);
  
  const baseUrl = 'https://leatex.ee';
  
  const finalTitle = seoData.title || 'Leatex - Kvaliteetsed kotid ja pakendid';
  console.log('generatePageMetadata - final title:', finalTitle);
  
  return {
    title: finalTitle,
    description: seoData.description || 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
    keywords: seoData.keywords || 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine',
    openGraph: {
      title: seoData.title || 'Leatex - Kvaliteetsed kotid ja pakendid',
      description: seoData.description || 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      type: 'website',
      url: baseUrl,
      siteName: 'Leatex',
      locale: 'et_EE',
      images: [
        {
          url: 'https://lovable.dev/opengraph-image-p98pqg.png',
          width: 1200,
          height: 630,
          alt: 'Leatex - Kvaliteetsed kotid ja pakendid',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@leatexee',
      title: seoData.title || 'Leatex - Kvaliteetsed kotid ja pakendid',
      description: seoData.description || 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      images: ['https://lovable.dev/opengraph-image-p98pqg.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: baseUrl,
      languages: {
        'et': baseUrl,
        'x-default': baseUrl,
      },
    },
  };
}
