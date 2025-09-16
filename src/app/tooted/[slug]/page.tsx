import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import { generateProductMetadata } from '@/lib/seo';
import ProductDetailClient from './ProductDetailClient';
import ProductSchema from '@/components/seo/ProductSchema';

// Create a server-side Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface Product {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  image?: string;
  slug: string;
  type: string;
  base_price: number;
  colors?: string[];
  color_images?: Record<string, string>;
  main_color?: string;
  size_multipliers?: Record<string, number>;
  priority?: number;
  material?: string;
  sizes?: string[];
  badges?: string[];
  additional_images?: string[];
  size_images?: Record<string, string>;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  model?: string;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  console.log('generateMetadata called for product:', slug);
  return generateProductMetadata(slug);
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  console.log('ProductDetailPage - slug:', slug);
  console.log('ProductDetailPage - supabaseUrl:', supabaseUrl);
  console.log('ProductDetailPage - supabaseServiceKey:', supabaseServiceKey ? 'Present' : 'Missing');

  try {
    // Fetch product data server-side
    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single();

    console.log('ProductDetailPage - product data:', product);
    console.log('ProductDetailPage - error:', error);

    if (error || !product) {
      console.error('Product not found:', error);
      notFound();
    }

    return (
      <>
        <ProductSchema product={product} />
        <ProductDetailClient initialProduct={product} />
      </>
    );
  } catch (error) {
    console.error('Error fetching product:', error);
    notFound();
  }
}
