'use client'

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { usePricing } from "@/hooks/usePricing";

// Product interface
interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  image_url?: string;
  category: string;
  type: string;
  material: string;
  colors: string[];
  sizes: string[];
  badges: string[];
  model: string;
  seo_keywords: string;
  slug: string;
  created_at: string;
  base_price: number;
  color_images?: Record<string, string>;
  main_color?: string;
  size_multipliers?: Record<string, number>;
  priority?: number;
}

// Color mapping for display - same as used in design-styles-reference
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

const RiidestKotid = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  
  // Dynamic content state
  const [header, setHeader] = useState("");
  const [headerHighlight, setHeaderHighlight] = useState("");
  const [description, setDescription] = useState("");
  
  // Pricing hook
  const { calculateMinimumPrice } = usePricing();

  // Fetch products and content
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      // First, let's check what types exist in products table
      const { data: allProducts, error: allProductsError } = await supabase
        .from("products")
        .select("type")
        .not("type", "is", null);
      
      console.log("Available types:", allProducts?.map(p => p.type));
      
      // Let's also check what products exist and their types
      const { data: allProductsWithDetails } = await supabase
        .from("products")
        .select("id, name, type, colors, color_images")
        .limit(10);
      
      console.log("Sample products with types and colors:", allProductsWithDetails);

      // Fetch products where type is cotton_bag (riidest-kotid)
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("type", "cotton_bag")
        .order("priority", { ascending: true });
      
      let productsData = null;
      if (data && data.length > 0) {
        console.log(`Found ${data.length} cotton_bag products`);
        productsData = data;
      } else {
        console.log("No cotton_bag products found");
      }

      // If no cotton_bag products found, set empty array
      if (!productsData || productsData.length === 0) {
        console.log("No cotton_bag products found");
        productsData = [];
      }

      if (productsData) {
        setProducts(productsData);
        setFilteredProducts(productsData);
      }

      // Fetch page content - try different page names
      const possiblePages = ["riidest-kotid", "riidest_kotid", "riidestkotid", "cotton_bag", "cotton-bag"];
      let contentData = null;

      for (const page of possiblePages) {
        const { data } = await supabase
          .from("website_content")
          .select("key, value")
          .eq("page", page);
        
        if (data && data.length > 0) {
          console.log(`Found content for page: ${page}`);
          contentData = data;
          break;
        }
      }

      // If no specific page content found, try to get any content
      if (!contentData || contentData.length === 0) {
        const { data: allContentData } = await supabase
          .from("website_content")
          .select("key, value");
        
        if (allContentData) {
          console.log("Available content keys:", allContentData.map(c => c.key));
          contentData = allContentData;
        }
      }

      if (contentData) {
        // Try different possible keys
        const headerKey = contentData.find((row: any) => 
          row.key === "riidest_kotid_header" || 
          row.key === "riidest-kotid_header" ||
          row.key === "cotton_bag_header" ||
          row.key === "header"
        )?.value || "Riidest Kotid";
        
        const headerHighlightKey = contentData.find((row: any) => 
          row.key === "riidest_kotid_header_highlight" || 
          row.key === "riidest-kotid_header_highlight" ||
          row.key === "cotton_bag_header_highlight" ||
          row.key === "header_highlight"
        )?.value || "Riidest";
        
        const descriptionKey = contentData.find((row: any) => 
          row.key === "riidest_kotid_description" || 
          row.key === "riidest-kotid_description" ||
          row.key === "cotton_bag_description" ||
          row.key === "description"
        )?.value || "Kvaliteetsed riidest kotid erinevate suuruste ja värvidega. Ideaalne brändinguks ja igapäevaseks kasutamiseks.";

        setHeader(headerKey);
        setHeaderHighlight(headerHighlightKey);
        setDescription(descriptionKey);
      } else {
        // Fallback content
        setHeader("Riidest Kotid");
        setHeaderHighlight("Riidest");
        setDescription("Kvaliteetsed riidest kotid erinevate suuruste ja värvidega. Ideaalne brändinguks ja igapäevaseks kasutamiseks.");
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = [...products];

    // Apply material filter
    if (selectedMaterial !== "all") {
      result = result.filter(product => product.material === selectedMaterial);
    }

    // Apply color filter
    if (selectedColor !== "all") {
      result = result.filter(product => product.colors?.some(color => color === selectedColor));
    }

    // Apply size filter
    if (selectedSize !== "all") {
      result = result.filter(product => product.sizes?.includes(selectedSize));
    }

    // Apply search filter
    if (searchTerm.trim() !== "") {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(product => {
        const nameMatch = product.name.toLowerCase().includes(searchLower);
        const descriptionMatch = product.description.toLowerCase().includes(searchLower);
        const materialMatch = product.material?.toLowerCase().includes(searchLower) || false;
        const colorsMatch = product.colors?.some(color => color.toLowerCase().includes(searchLower)) || false;
        const sizesMatch = product.sizes?.some(size => size.toLowerCase().includes(searchLower)) || false;
        const badgesMatch = product.badges?.some(badge => badge.toLowerCase().includes(searchLower)) || false;
        const modelMatch = product.model?.toLowerCase().includes(searchLower) || false;
        const seoKeywordsMatch = product.seo_keywords?.toLowerCase().includes(searchLower) || false;
        
        return nameMatch || descriptionMatch || materialMatch || colorsMatch || sizesMatch || badgesMatch || modelMatch || seoKeywordsMatch;
      });
    }

    // Apply sorting
    switch (sortBy) {
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case "oldest":
        result.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
        break;
      case "popular":
      default:
        // Sort by priority (lower number = higher priority)
        result.sort((a, b) => (a.priority || 50) - (b.priority || 50));
        break;
    }

    setFilteredProducts(result);
  }, [products, searchTerm, selectedMaterial, selectedColor, selectedSize, sortBy]);

  // Get unique values for filters
  const materials = Array.from(new Set(products.map(p => p.material).filter(Boolean)));
  const colors = Array.from(new Set(products.flatMap(p => p.colors || [])));
  const sizes = Array.from(new Set(products.flatMap(p => p.sizes || [])));

  if (loading) {
    return <div className="py-32 text-center text-gray-500">Laadimine...</div>;
  }

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="mb-6">
          <Breadcrumb />
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-6 break-words">
              {headerHighlight && header.includes(headerHighlight) ? (
                <>
                  {header.split(headerHighlight)[0]}
                  <span className="text-[#ea384c]">{headerHighlight}</span>
                  {header.split(headerHighlight)[1]}
                </>
              ) : header}
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 break-words">
              {description}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Filters and Search */}
        <div className="mb-8">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Otsi tooteid..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Material Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Materjal</label>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300"
                >
                  <option value="all">Kõik materjalid</option>
                  {materials.map(material => (
                    <option key={material} value={material}>{material}</option>
                  ))}
                </select>
              </div>

              {/* Color Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Värv</label>
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300"
                >
                  <option value="all">Kõik värvid</option>
                  {colors.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>

              {/* Size Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Suurus</label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300"
                >
                  <option value="all">Kõik suurused</option>
                  {sizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              {/* Sort Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sorteeri</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300"
                >
                  <option value="popular">Populaarsed</option>
                  <option value="name">Nimi A-Z</option>
                  <option value="newest">Uusimad</option>
                  <option value="oldest">Vanimad</option>
                </select>
              </div>
            </div>

            {/* Results count */}
            <div className="mt-4 text-sm text-gray-600">
              Leitud {filteredProducts.length} toodet
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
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
           
           // Debug logging for colors
           console.log(`Product ${product.name}:`, {
             colors: product.colors,
             color_images: product.color_images,
             availableColors: availableColors
           });

           // Calculate minimum price
           const minimumPrice = calculateMinimumPrice(product.base_price || 0, product.type);

           return (
             <Link key={product.id} href={`/tooted/${product.slug}`}>
               <div className="group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 h-full flex flex-col">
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
                 <div className="p-4 flex-grow flex flex-col">
                   <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-gray-900">
                     {product.name}
                   </h3>
                   <p className="text-gray-600 text-sm mb-3 flex-grow">
                     {truncatedDescription}
                   </p>
                   
                   {/* Color indicators */}
                   {availableColors.length > 0 && (
                     <div className="flex gap-1 mb-2 flex-wrap">
                       {availableColors.slice(0, 5).map((color, index) => (
                         <div
                           key={index}
                           className="w-4 h-4 rounded-full border border-gray-300 shadow-sm"
                           style={{ backgroundColor: getColorStyle(color) }}
                           title={color}
                         />
                       ))}
                       {availableColors.length > 5 && (
                         <div className="w-4 h-4 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs text-gray-600">
                           +{availableColors.length - 5}
                         </div>
                       )}
                     </div>
                   )}

                   {/* Price */}
                   <div className="mt-auto">
                     {minimumPrice ? (
                       <p className="text-[#ea384c] font-medium">
                         Alates €{minimumPrice.toFixed(2)}
                       </p>
                     ) : (
                       <p className="text-gray-400 font-medium">
                         Küsi pakkumist
                       </p>
                     )}
                   </div>
                 </div>

                 {/* Footer */}
                 <div className="p-4 pt-0">
                   <div className="w-full bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm text-center">
                     Vaata details
                   </div>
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
            {(searchTerm || selectedMaterial !== "all" || selectedColor !== "all" || selectedSize !== "all") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedMaterial("all");
                  setSelectedColor("all");
                  setSelectedSize("all");
                }}
                className="mt-4 text-[#ea384c] hover:text-[#d32f3f] font-medium transition-colors"
              >
                Tühjenda filtrid
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RiidestKotid;
