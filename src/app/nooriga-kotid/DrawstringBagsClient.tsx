'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { usePricing } from '@/hooks/usePricing';
import FAQSection from '@/components/sections/FAQSection';
import GuaranteesSection from '@/components/sections/GuaranteesSection';
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb';
import SizeIndicator from '@/components/product/SizeIndicator';
import CollectionSchema from '@/components/seo/CollectionSchema';
import ItemListSchema from '@/components/seo/ItemListSchema';
import FAQSchema from '@/components/seo/FAQSchema';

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
}

interface ProductPageContent {
  drawstring_bag_title?: string;
  drawstring_bag_description?: string;
  drawstring_bag_highlight?: string;
}

const DrawstringBagsClient = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  
  // Content state
  const [pageContent, setPageContent] = useState<ProductPageContent>({});
  const [contentLoading, setContentLoading] = useState(true);
  
  // Pricing hook
  const { calculateMinimumPrice } = usePricing();

  // Fetch page content from Supabase
  useEffect(() => {
    const fetchPageContent = async () => {
      try {
        setContentLoading(true);
        
        // Fetch content for product pages
        const { data: contentData, error: contentError } = await supabase
          .from('website_content')
          .select('*')
          .eq('page', 'product_pages');

        if (contentError) {
          console.error('Error fetching page content:', contentError);
          return;
        }

        if (contentData) {
          const content: ProductPageContent = {};
          contentData.forEach((item: any) => {
            if (item.key === 'drawstring_bag_title') content.drawstring_bag_title = item.value;
            if (item.key === 'drawstring_bag_description') content.drawstring_bag_description = item.value;
            if (item.key === 'drawstring_bag_highlight') content.drawstring_bag_highlight = item.value;
          });
          setPageContent(content);
        }
      } catch (error) {
        console.error('Error fetching page content:', error);
      } finally {
        setContentLoading(false);
      }
    };

    fetchPageContent();
  }, []);

  // Fetch products from Supabase
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch drawstring bag products
        const { data: productsData, error: productsError } = await supabase
          .from('products')
          .select('*')
          .eq('type', 'drawstring_bag')
          .order('priority', { ascending: true });

        if (productsError) {
          console.error('Error fetching products:', productsError);
          setError('Failed to fetch products');
          return;
        }

        if (productsData) {
          setProducts(productsData);
          setFilteredProducts(productsData);
        }
      } catch (error) {
        console.error('Error:', error);
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Get available filter options
  const getAvailableFilters = () => {
    const materials = [...new Set(products.map(p => p.type).filter(Boolean))];
    const colors = [...new Set(products.flatMap(p => p.colors || []).filter(Boolean))];
    const sizes = [...new Set(products.flatMap(p => Object.keys(p.size_multipliers || {})).filter(Boolean))];
    
    return { materials, colors, sizes };
  };

  const { materials, colors, sizes } = getAvailableFilters();

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Material filter
    if (selectedMaterial !== "all") {
      filtered = filtered.filter(product => product.type === selectedMaterial);
    }

    // Color filter
    if (selectedColor !== "all") {
      filtered = filtered.filter(product => 
        product.colors?.includes(selectedColor) || 
        product.color_images?.[selectedColor]
      );
    }

    // Size filter
    if (selectedSize !== "all") {
      filtered = filtered.filter(product => 
        product.size_multipliers?.[selectedSize]
      );
    }

    // Sort products
    switch (sortBy) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
        filtered.sort((a, b) => (b.priority || 0) - (a.priority || 0));
        break;
      case "oldest":
        filtered.sort((a, b) => (a.priority || 0) - (b.priority || 0));
        break;
      case "popular":
      default:
        filtered.sort((a, b) => (a.priority || 0) - (b.priority || 0));
        break;
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedMaterial, selectedColor, selectedSize, sortBy]);

  // Color mapping function (same as design-styles-reference)
  const getColorStyle = (colorName: string) => {
    const colorValue = colorName.toLowerCase();
    
    return colorValue === 'naturalne' ? '#F5F5DC' :
      colorValue === 'punane' ? '#FF0000' :
      colorValue === 'must' ? '#000000' :
      colorValue === 'valge' ? '#FFFFFF' :
      colorValue === 'hall' ? '#808080' :
      colorValue === 'roosa' ? '#FFC0CB' :
      colorValue === 'lilla' ? '#800080' :
      colorValue === 'royal_sinine' ? '#4169E1' :
      colorValue === 'taevasinine' ? '#87CEEB' :
      colorValue === 'tume_sinine' ? '#000080' :
      colorValue === 'hele_roheline' ? '#90EE90' :
      colorValue === 'tume_roheline' ? '#006400' :
      colorValue === 'kollane' ? '#FFFF00' :
      colorValue === 'pehme_kollane' ? '#F0E68C' :
      colorValue === 'oranz' ? '#FFA500' :
      colorValue === 'granate' ? '#800000' : '#6b7280';
  };

  if (loading || contentLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ea384c] mx-auto mb-4"></div>
          <p className="text-gray-600">Laen tooteid...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-[#ea384c] text-white px-4 py-2 rounded-lg hover:bg-[#d32f3f] transition-colors"
          >
            Proovi uuesti
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen">
      {/* Structured Data */}
      {!loading && (
        <>
          <CollectionSchema 
            name={content?.drawstringBagTitle || "Nööriga kotid"}
            description={content?.drawstringBagDescription || "Mugavad nööriga kotid spordivahenditele ja väikestele esemetele"}
            url="https://leatex.ee/nooriga-kotid"
            image="https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/product%20categories/noorigakotid.webp"
            numberOfItems={filteredProducts?.length || 0}
            mainEntity={filteredProducts?.map(product => ({
              name: product.name,
              url: `https://leatex.ee/tooted/${product.slug}`
            })) || []}
          />
          
          <ItemListSchema
            name={`${content?.drawstringBagTitle || "Nööriga kotid"} - tooted`}
            description="Valik mugavaid nööriga kotte personaliseeritud trükiga"
            url="https://leatex.ee/nooriga-kotid"
            items={filteredProducts?.map(product => ({
              name: product.name,
              url: `https://leatex.ee/tooted/${product.slug}`,
              image: product.image_url ? `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${product.image_url.replace('products/', '')}` : undefined,
              description: product.description,
              price: product.base_price,
              currency: "EUR"
            })) || []}
          />
          
          <FAQSchema faqs={[
            { question: content?.drawstringBagFaq0Question || "Millised materjalid on saadaval?", answer: content?.drawstringBagFaq0Answer || "Saadaval on erinevad materjalid: puuvill, polüester, nonwoven ja jute." },
            { question: content?.drawstringBagFaq1Question || "Kas nööriga kotid on reguleeritavad?", answer: content?.drawstringBagFaq1Answer || "Jah, kotid on varustatud reguleeritavate nööridega, mis muudab kandmise mugavaks." },
            { question: content?.drawstringBagFaq2Question || "Millised on trükivõimalused nööriga kottidel?", answer: content?.drawstringBagFaq2Answer || "Saame trükkida logosid, tekste ja kujundeid erinevatel meetoditel." },
            { question: content?.drawstringBagFaq3Question || "Kas nööriga kotid sobivad lastele?", answer: content?.drawstringBagFaq3Answer || "Jah, nööriga kotid on suurepärane valik lastele - need on kerged, ohutud ja lihtsad kasutada." },
            { question: content?.drawstringBagFaq4Question || "Millised suurused on saadaval?", answer: content?.drawstringBagFaq4Answer || "Pakume erinevaid suurusi vastavalt vajadusele." }
          ]} />
        </>
      )}
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <WorkingBreadcrumb 
          items={[
            { name: 'Avaleht', url: 'https://leatex.ee' },
            { name: 'Tooted', url: 'https://leatex.ee/tooted' },
            { name: 'Nööriga kotid', url: 'https://leatex.ee/nooriga-kotid' }
          ]}
          className="mb-6"
        />
      </div>
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 py-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6">
            {pageContent.drawstring_bag_title || 'Nööriga kotid'}
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {pageContent.drawstring_bag_description || 'Mugavad nööriga kotid spordivahenditele ja väikestele esemetele. Kerged, vastupidavad ja lihtsad kasutada.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pb-12 sm:pb-16">
        {/* Search */}
                <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm mb-4 sm:mb-6">
                    <div className="w-full">
          <div className="relative">
            <input
              type="text"
              placeholder="Otsi tooteid..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full px-4 py-2.5 sm:py-3 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300 text-sm sm:text-base"
            />
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

        {/* Filters */}
                <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 mb-6 sm:mb-10">
        {(selectedMaterial !== "all" || selectedColor !== "all" || selectedSize !== "all" || searchTerm) && (
          <div className="mb-4 flex justify-end">
            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedMaterial("all");
                setSelectedColor("all");
                setSelectedSize("all");
              }}
                              className="text-[#ea384c] hover:text-[#ea384c]/80 hover:bg-[#ea384c]/5 font-medium px-2 py-1 rounded text-sm"
            >
              ✕ Tühjenda filtrid
            </button>
          </div>
        )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {/* Material Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-800 flex items-center gap-2">
              <div className="w-1 h-4 bg-[#ea384c] rounded-full"></div>
              Materjal
            </label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#ea384c] transition-colors bg-gray-50/50 hover:bg-white text-sm"
            >
              <option value="all">Kõik materjalid</option>
              {materials.map(material => (
                <option key={material} value={material}>{material}</option>
              ))}
            </select>
          </div>

          {/* Color Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-800 flex items-center gap-2">
              <div className="w-1 h-4 bg-[#ea384c] rounded-full"></div>
              Värv
            </label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#ea384c] transition-colors bg-gray-50/50 hover:bg-white text-sm"
            >
              <option value="all">Kõik värvid</option>
              {colors.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>

          {/* Size Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-800 flex items-center gap-2">
              <div className="w-1 h-4 bg-[#ea384c] rounded-full"></div>
              Suurus
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#ea384c] transition-colors bg-gray-50/50 hover:bg-white text-sm"
            >
              <option value="all">Kõik suurused</option>
              {sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          {/* Sort Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-800 flex items-center gap-2">
              <div className="w-1 h-4 bg-[#ea384c] rounded-full"></div>
              Sorteeri
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#ea384c] transition-colors bg-gray-50/50 hover:bg-white text-sm"
            >
              <option value="popular">Populaarsed</option>
              <option value="name">Nimi A-Z</option>
              <option value="newest">Uusimad</option>
              <option value="oldest">Vanimad</option>
            </select>
          </div>
        </div>
      </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {filteredProducts.map((product) => {
              // Use main color image if available, otherwise use regular image
              const mainImage = product.main_color && product.color_images && product.color_images[product.main_color]
                ? product.color_images[product.main_color]
                : product.image || product.image_url || '/placeholder.svg';

              // Process image URL for Supabase
              let imageUrl = mainImage;
              if (imageUrl.includes('supabase.co') || imageUrl.startsWith('products/')) {
                if (imageUrl.startsWith('products/')) {
                  imageUrl = `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${imageUrl.replace('products/', '')}`;
                } else if (!imageUrl.startsWith('https://')) {
                  imageUrl = `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/${imageUrl.split('/').slice(1).join('/')}`;
                }
              }

              // Truncate description to match reference
              const truncatedDescription = product.description 
                ? product.description.split(' ').slice(0, 8).join(' ') + (product.description.split(' ').length > 8 ? '...' : '')
                : '';

              // Get available colors from color_images
              const availableColors = product.color_images ? Object.keys(product.color_images) : (product.colors || []);
              
              // Calculate minimum price
              const minimumPrice = calculateMinimumPrice(product.base_price || 0, product.type);

              return (
                <Link key={product.id} href={`/tooted/${product.slug}`} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 h-full flex flex-col group cursor-pointer">
                  {/* Product Image */}
                  <div className="aspect-square w-full relative overflow-hidden bg-gray-100">
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder.svg';
                      }}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-3 sm:p-4 flex-grow flex flex-col">
                    <h3 className="text-base sm:text-lg font-semibold mb-2 line-clamp-2 text-gray-900 leading-tight group-hover:text-[#ea384c] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-3 flex-grow leading-relaxed">
                      {truncatedDescription}
                    </p>
                    
                    {/* Color indicators */}
                    {availableColors.length > 0 && (
                      <div className="flex gap-1 mb-2 flex-wrap">
                        {availableColors.slice(0, 5).map((color, index) => (
                          <div
                            key={index}
                            className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-gray-300 shadow-sm"
                            style={{ backgroundColor: getColorStyle(color) }}
                            title={color}
                          />
                        ))}
                        {availableColors.length > 5 && (
                          <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs text-gray-600">
                            +{availableColors.length - 5}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Size indicators */}
                    {product.sizes && product.sizes.length > 0 && (
                      <SizeIndicator 
                        sizes={product.sizes} 
                        maxVisible={3}
                        className="mb-2"
                      />
                    )}

                    {/* Price */}
                    <div className="mt-auto">
                      {minimumPrice ? (
                        <p className="text-[#ea384c] font-medium text-sm sm:text-base">
                          Alates €{minimumPrice.toFixed(2)}
                        </p>
                      ) : (
                        <p className="text-gray-400 font-medium text-sm sm:text-base">
                          Küsi pakkumist
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-500 text-lg">
              {searchTerm || selectedMaterial !== "all" || selectedColor !== "all" || selectedSize !== "all" 
                ? "Tooteid ei leitud valitud filtritega" 
                : "Hetkel pole tooteid saadaval"}
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <FAQSection category="drawstring" />

        {/* Guarantees Section */}
        <GuaranteesSection />
      </div>
    </div>
  );
};

export default DrawstringBagsClient;
