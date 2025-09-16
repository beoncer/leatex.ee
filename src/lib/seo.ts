import { createClient } from '@supabase/supabase-js';
import { Metadata } from 'next';

// Create a server-side Supabase client for SEO functions
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export interface SEOMetadata {
  title?: string;
  description?: string;
  keywords?: string;
}

export interface ProductSEOData {
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  name: string;
  description: string;
  image_url?: string;
  slug: string;
}

export async function getPageSEO(pageSlug: string): Promise<SEOMetadata> {
  try {
    console.log(`Fetching SEO data for page: ${pageSlug}`);
    console.log(`Supabase URL: ${supabaseUrl}`);
    console.log(`Supabase Service Key: ${supabaseServiceKey ? 'Present' : 'Missing'}`);
    
    // Add timeout to prevent hanging requests
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Database timeout')), 5000); // 5 second timeout
    });
    
    // First, let's try to get all records to see what's in the table
    const fetchAllPromise = supabase
      .from('seo_metadata')
      .select('*');
    
    const { data: allData, error: allError } = await Promise.race([fetchAllPromise, timeoutPromise]) as any;
    
    console.log('All SEO data:', allData);
    console.log('All SEO error:', allError);
    
    // Let's also try a different approach - check if the table exists
    const tableCheckPromise = supabase
      .from('seo_metadata')
      .select('count')
      .limit(1);
    
    const { data: tableCheck, error: tableError } = await Promise.race([tableCheckPromise, timeoutPromise]) as any;
    
    console.log('Table check:', tableCheck);
    console.log('Table error:', tableError);
    
    // Now try the specific query
    const specificQueryPromise = supabase
      .from('seo_metadata')
      .select('title, description, keywords')
      .eq('page', pageSlug)
      .single();

    const { data, error } = await Promise.race([specificQueryPromise, timeoutPromise]) as any;

    if (error) {
      console.log(`Error fetching SEO data for page: ${pageSlug}`, error);
      return {
        title: 'Leatex - Kvaliteetsed kotid ja pakendid',
        description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
        keywords: 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine'
      };
    }

    console.log(`SEO data found for ${pageSlug}:`, data);
    return data || {
      title: 'Leatex - Kvaliteetsed kotid ja pakendid',
      description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      keywords: 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine'
    };
  } catch (error) {
    console.log(`Error fetching SEO data for ${pageSlug}:`, error);
    return {
      title: 'Leatex - Kvaliteetsed kotid ja pakendid',
      description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      keywords: 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine'
    };
  }
}

export async function getProductSEO(slug: string): Promise<ProductSEOData | null> {
  try {
    console.log(`Fetching product SEO data for slug: ${slug}`);
    
    // Add timeout to prevent hanging requests
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Database timeout')), 5000); // 5 second timeout
    });
    
    const fetchPromise = supabase
      .from('products')
      .select('seo_title, seo_description, seo_keywords, name, description, image_url, slug')
      .eq('slug', slug)
      .single();

    const { data: product, error } = await Promise.race([fetchPromise, timeoutPromise]) as any;

    if (error) {
      console.log(`Error fetching product SEO data for slug: ${slug}`, error);
      return null;
    }

    console.log(`Product SEO data found for ${slug}:`, product);
    return product;
  } catch (error) {
    console.log(`Error fetching product SEO data for ${slug}:`, error);
    return null;
  }
}

export async function generatePageMetadata(pageSlug: string): Promise<Metadata> {
  const baseUrl = 'https://www.leatex.ee';
  
  // ALWAYS return metadata - never fail
  try {
    const seoData = await getPageSEO(pageSlug);
    
    console.log('generatePageMetadata - seoData received:', seoData);
    console.log('generatePageMetadata - seoData.title:', seoData.title);
    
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
        title: finalTitle,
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
  } catch (error) {
    console.error('generatePageMetadata - error occurred, returning fallback:', error);
    
    // CRITICAL: ALWAYS return metadata even if everything fails
    return {
      title: 'Leatex - Kvaliteetsed kotid ja pakendid',
      description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      keywords: 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine',
      openGraph: {
        title: 'Leatex - Kvaliteetsed kotid ja pakendid',
        description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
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
        title: 'Leatex - Kvaliteetsed kotid ja pakendid',
        description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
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
}

export async function generateProductMetadata(slug: string): Promise<Metadata> {
  console.log('generateProductMetadata called with slug:', slug);
  
  const baseUrl = 'https://www.leatex.ee';
  const productUrl = `${baseUrl}/tooted/${slug}`;
  
  // ALWAYS return metadata - never fail
  try {
    const productData = await getProductSEO(slug);
    
    if (!productData) {
      console.log('generateProductMetadata - product not found, returning fallback');
      // Fallback metadata - ALWAYS return something
      return {
        title: `Toodet ei leitud - Leatex`,
        description: 'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi kvaliteetseid kotte ja pakendeid.',
        keywords: 'kotid, pakendid, Leatex, kvaliteetsed tooted',
        openGraph: {
          title: `Toodet ei leitud - Leatex`,
          description: 'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi kvaliteetseid kotte ja pakendeid.',
          type: 'website',
          url: productUrl,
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
          title: `Toodet ei leitud - Leatex`,
          description: 'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi kvaliteetseid kotte ja pakendeid.',
          images: ['https://lovable.dev/opengraph-image-p98pqg.png'],
        },
        robots: {
          index: false,
          follow: true,
        },
        alternates: {
          canonical: productUrl,
          languages: {
            'et': productUrl,
            'x-default': productUrl,
          },
        },
      };
    }
    
    console.log('generateProductMetadata - productData received:', productData);
    
    // Use SEO fields with fallbacks to product data - ALWAYS have fallbacks
    const finalTitle = productData.seo_title || productData.name || 'Kvaliteetne toode - Leatex';
    const finalDescription = productData.seo_description || productData.description || 'Kvaliteetsed kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!';
    const finalKeywords = productData.seo_keywords || 'kotid, pakendid, trükk, personaliseerimine, Leatex';
    
    console.log('generateProductMetadata - final metadata:', {
      title: finalTitle,
      description: finalDescription,
      keywords: finalKeywords,
      url: productUrl
    });
    
    // Process product image for Open Graph - ALWAYS have fallback
    const processImageUrl = (url: string) => {
      if (!url) return 'https://lovable.dev/opengraph-image-p98pqg.png';
      
      if (url.includes('supabase.co') || url.startsWith('products/')) {
        if (url.startsWith('products/')) {
          return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${url.replace('products/', '')}`;
        } else if (!url.startsWith('https://')) {
          return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/${url.split('/').slice(1).join('/')}`;
        }
      }
      return url;
    };
    
    const productImage = productData.image_url;
    const ogImage = productImage ? processImageUrl(productImage) : 'https://lovable.dev/opengraph-image-p98pqg.png';
    
    const metadata = {
      title: finalTitle,
      description: finalDescription,
      keywords: finalKeywords,
      openGraph: {
        title: finalTitle,
        description: finalDescription,
        type: 'website',
        url: productUrl,
        siteName: 'Leatex',
        locale: 'et_EE',
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: finalTitle,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        site: '@leatexee',
        title: finalTitle,
        description: finalDescription,
        images: [ogImage],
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
        canonical: productUrl,
        languages: {
          'et': productUrl,
          'x-default': productUrl,
        },
      },
    };
    
    console.log('generateProductMetadata - returning metadata:', metadata);
    return metadata;
    
  } catch (error) {
    console.error('generateProductMetadata - error occurred, returning fallback:', error);
    
    // CRITICAL: ALWAYS return metadata even if everything fails
    return {
      title: 'Kvaliteetsed kotid ja pakendid - Leatex',
      description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      keywords: 'kotid, pakendid, puuvillakotid, paberkotid, trükk, personaliseerimine, Leatex',
      openGraph: {
        title: 'Kvaliteetsed kotid ja pakendid - Leatex',
        description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
        type: 'website',
        url: productUrl,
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
        title: 'Kvaliteetsed kotid ja pakendid - Leatex',
        description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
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
        canonical: productUrl,
        languages: {
          'et': productUrl,
          'x-default': productUrl,
        },
      },
    };
  }
}
