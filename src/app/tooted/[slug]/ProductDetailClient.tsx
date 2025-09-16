'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { usePricing } from '@/hooks/usePricing';
import ColorPicker from '@/components/product/ColorPicker';
import { ProductBadge, BadgeType } from '@/components/product/ProductBadge';
import ProductTechnicalDetails from '@/components/product/ProductTechnicalDetails';
import OrderingFAQSection from '@/components/seo/OrderingFAQSection';
import OrderingFAQStructuredData from '@/components/seo/OrderingFAQStructuredData';
import Breadcrumb from '@/components/ui/Breadcrumb';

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

interface ProductDetailClientProps {
  initialProduct?: Product | null;
}

export default function ProductDetailClient({ initialProduct }: ProductDetailClientProps) {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  
  // Calculator state
  const [quantity, setQuantity] = useState<string>("1");
  const [printType, setPrintType] = useState<string>("without");
  const [colorCount, setColorCount] = useState<number>(1);
  
  // Inquiry form state
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitMessage, setSubmitMessage] = useState<string>("");
  
  // Use the pricing system
  const { calculatePrice, loading: pricingLoading, quantityMultipliers } = usePricing();

  // Handle inquiry form submission
  const handleInquirySubmit = async () => {
    // Validate required fields
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setSubmitMessage("Palun täitke kõik väljad.");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setSubmitMessage("Palun sisestage korrektne e-posti aadress.");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Calculate current pricing
      const currentPrice = calculatePrice(
        product?.base_price || 0,
        parseInt(quantity),
        selectedSize,
        printType === 'with',
        colorCount
      );

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'product',
          name,
          email,
          phone,
          message,
          sourcePage: window.location.href,
          product: product,
          quantity: parseInt(quantity),
          size: selectedSize,
          color: selectedColor,
          printType: printType === 'with' ? 'with_print' : 'without_print',
          printDetails: printType === 'with' ? `${colorCount} värv trükk` : undefined,
          unitPrice: currentPrice.unitPrice,
          totalPrice: currentPrice.totalPrice,
          printCost: currentPrice.printCost
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitMessage("Päring saadetud! Võtame teiega peagi ühendust.");
        // Clear form
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setTimeout(() => setSubmitMessage(""), 5000);
      } else {
        throw new Error(result.error || 'Failed to send inquiry');
      }
    } catch (error) {
      console.error('Error sending inquiry:', error);
      setSubmitMessage("Päringu saatmine ebaõnnestus. Palun proovige uuesti.");
      setTimeout(() => setSubmitMessage(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update selected image when color or size changes
  useEffect(() => {
    if (product) {
      let newImage = null;
      
      // Priority: 1. Selected color image, 2. Main color image, 3. Size image, 4. Fallback
      if (selectedColor && product.color_images && product.color_images[selectedColor]) {
        newImage = product.color_images[selectedColor];
        console.log('Using selected color image:', newImage);
      } else if (product.main_color && product.color_images && product.color_images[product.main_color]) {
        newImage = product.color_images[product.main_color];
        console.log('Using main color image:', newImage);
      } else if (selectedSize && product.size_images && product.size_images[selectedSize]) {
        newImage = product.size_images[selectedSize];
        console.log('Using size-specific image:', newImage);
      } else if (product.image || product.image_url) {
        newImage = product.image || product.image_url;
        console.log('Using fallback image:', newImage);
      }
      
      setSelectedImage(newImage || null);
    }
  }, [selectedColor, selectedSize, product]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        if (!slug) throw new Error("No slug provided");
        
        // Fetch product by slug
        const { data: productData, error } = await supabase
          .from('products')
          .select('*')
          .eq('slug', slug)
          .single();

        if (error) {
          console.error('Error fetching product:', error);
          throw error;
        }

        if (productData) {
          console.log('Fetched product data:', productData);
          setProduct(productData);
          
          // Set initial color: main_color if set, else first color
          if (productData.main_color && productData.colors && productData.colors.includes(productData.main_color)) {
            setSelectedColor(productData.main_color || null);
          } else if (productData.colors && productData.colors.length > 0) {
            setSelectedColor(productData.colors[0]);
          }
          
          // Set initial size if product has sizes
          if (productData.sizes && productData.sizes.length > 0) {
            setSelectedSize(productData.sizes[0]);
          }
          
          // Set initial image
          if (productData.main_color && productData.color_images && productData.color_images[productData.main_color]) {
            setSelectedImage(productData.color_images[productData.main_color]);
          } else if (productData.image || productData.image_url) {
            setSelectedImage(productData.image || productData.image_url);
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    // Only fetch if we don't have initial product data
    if (!initialProduct) {
      fetchProduct();
    } else {
      // Initialize with initial product data
      setProduct(initialProduct);
      
      // Set initial color: main_color if set, else first color
      if (initialProduct.main_color && initialProduct.colors && initialProduct.colors.includes(initialProduct.main_color)) {
        setSelectedColor(initialProduct.main_color || null);
      } else if (initialProduct.colors && initialProduct.colors.length > 0) {
        setSelectedColor(initialProduct.colors[0]);
      }
      
      // Set initial size if product has sizes
      if (initialProduct.sizes && initialProduct.sizes.length > 0) {
        setSelectedSize(initialProduct.sizes[0]);
      }
      
      // Set initial image
      if (initialProduct.main_color && initialProduct.color_images && initialProduct.color_images[initialProduct.main_color]) {
        setSelectedImage(initialProduct.color_images[initialProduct.main_color]);
      } else if (initialProduct.image || initialProduct.image_url) {
        setSelectedImage(initialProduct.image || initialProduct.image_url || null);
      }
    }
  }, [slug, initialProduct]);

  // Calculate price using the new system
  const priceResult = product ? calculatePrice({
    basePrice: product.base_price,
    quantity: parseInt(quantity),
    colorCount: printType === "with" ? colorCount : 0,
    withPrint: printType === "with",
    size: selectedSize || undefined,
    productType: product.type,
    product: product
  }) : null;

  // Find the lowest multiplier
  const lowestMultiplier = quantityMultipliers.length > 0 ? Math.min(...quantityMultipliers.map((m: any) => m.multiplier)) : 1;
  const lowestPossiblePrice = product ? product.base_price * lowestMultiplier : undefined;

  // Get color label for display
  const getColorLabel = (colorValue: string) => {
    const colorValueLower = colorValue.toLowerCase();
    
    return colorValueLower === 'naturalne' ? 'Naturalne' :
      colorValueLower === 'punane' ? 'Punane' :
      colorValueLower === 'must' ? 'Must' :
      colorValueLower === 'valge' ? 'Valge' :
      colorValueLower === 'hall' ? 'Hall' :
      colorValueLower === 'roosa' ? 'Roosa' :
      colorValueLower === 'lilla' ? 'Lilla' :
      colorValueLower === 'royal_sinine' ? 'Royal sinine' :
      colorValueLower === 'taevasinine' ? 'Taevasinine' :
      colorValueLower === 'tume_sinine' ? 'Tume sinine' :
      colorValueLower === 'hele_roheline' ? 'Hele roheline' :
      colorValueLower === 'tume_roheline' ? 'Tume roheline' :
      colorValueLower === 'kollane' ? 'Kollane' :
      colorValueLower === 'pehme_kollane' ? 'Pehme kollane' :
      colorValueLower === 'oranz' ? 'Oranž' :
      colorValueLower === 'granate' ? 'Granate' : colorValue;
  };

  // Build unified thumbnail list: color images, size images, then additional images (no duplicates)
  const unifiedThumbnails: { url: string; type: string; key: string; label?: string }[] = [];
  const urlSet = new Set<string>();
  if (product) {
    // Color images
    if (product.colors && product.color_images) {
      for (const color of product.colors) {
        const url = product.color_images[color];
        if (url && !urlSet.has(url)) {
          unifiedThumbnails.push({ url, type: 'color', key: `color-${color}`, label: getColorLabel(color) });
          urlSet.add(url);
        }
      }
    }
    // Size images
    if (product.sizes && product.size_images) {
      for (const size of product.sizes) {
        const url = product.size_images[size];
        if (url && !urlSet.has(url)) {
          unifiedThumbnails.push({ url, type: 'size', key: `size-${size}`, label: size });
          urlSet.add(url);
        }
      }
    }
    // Additional images
    if (product.additional_images && product.additional_images.length > 0) {
      for (let i = 0; i < product.additional_images.length; i++) {
        const url = product.additional_images[i];
        if (url && !urlSet.has(url)) {
          unifiedThumbnails.push({ url, type: 'additional', key: `additional-${i}` });
          urlSet.add(url);
        }
      }
    }
  }

  // Process image URL for Supabase
  const processImageUrl = (url: string) => {
    if (url.includes('supabase.co') || url.startsWith('products/')) {
      if (url.startsWith('products/')) {
        return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${url.replace('products/', '')}`;
      } else if (!url.startsWith('https://')) {
        return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/${url.split('/').slice(1).join('/')}`;
      }
    }
    return url;
  };

  if (loading) {
    return (
      <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20 py-16">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-gray-200 h-96 rounded"></div>
            <div>
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-6"></div>
              <div className="h-10 bg-gray-200 rounded w-1/3 mb-4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Toodet ei leitud</h2>
        <p className="mb-8">Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi tooteid.</p>
        <Link 
          href="/tooted"
          className="bg-[#ea384c] text-white px-6 py-3 rounded-lg hover:bg-[#d32f3f] transition-colors inline-block"
        >
          Tagasi toodete juurde
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto w-full px-3 sm:px-4 md:px-6 lg:px-8 xl:px-20 py-6 sm:py-8 md:py-10">
      {/* Enhanced Breadcrumb Navigation with Schema */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-2 sm:pt-4">
        <Breadcrumb 
          items={[
            { name: 'Avaleht', url: 'https://leatex.ee' },
            { name: 'Tooted', url: 'https://leatex.ee/tooted' },
            { name: product.name, url: `https://leatex.ee/tooted/${product.slug}` }
          ]}
          className="mb-4 sm:mb-6"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
        {/* Image section */}
        <div className="space-y-4 sm:space-y-6">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
            {selectedImage && (
              <img
                src={processImageUrl(selectedImage)}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder.svg';
                }}
              />
            )}
          </div>
          {/* Unified thumbnail gallery */}
          {unifiedThumbnails.length > 0 && (
            <div className="flex flex-wrap gap-2 sm:gap-3 mt-2 sm:mt-4">
              {unifiedThumbnails.map(({ url, key, label }) => (
                <div
                  key={key}
                  className={`relative cursor-pointer transition-all duration-200 ${
                    selectedImage === url ? 'ring-2 ring-[#ea384c] ring-offset-1 sm:ring-offset-2' : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-1'
                  }`}
                  onClick={() => setSelectedImage(url)}
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg overflow-hidden bg-gray-100 border">
                    <img
                      src={processImageUrl(url)}
                      alt={label ? `${product.name} ${label}` : product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder.svg';
                      }}
                    />
                  </div>
                  {selectedImage === url && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-[#ea384c] rounded-full border-2 border-white" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product details section */}
        <div className="space-y-4 sm:space-y-6">
          {/* Title, model and badges */}
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">{product.name}</h1>
            
            {/* Display model under the title */}
            {product.model && (
              <p className="text-base sm:text-lg text-gray-600 mt-1">Mudel: {product.model}</p>
            )}
            
            {product.badges && product.badges.length > 0 && (
              <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
                {product.badges.map((badge) => (
                  <ProductBadge key={badge} type={badge as BadgeType} />
                ))}
              </div>
            )}
          </div>

          <div className="prose max-w-none">
            <p className="text-sm sm:text-base text-gray-600 break-words whitespace-pre-wrap leading-relaxed">{product.description}</p>
          </div>

          {/* Product options section */}
          <div className="space-y-4">
            {/* Size selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Suurus</label>
                <select
                  value={selectedSize || ""}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
                >
                  <option value="">Vali suurus</option>
                  {product.sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Color selection */}
            {product.colors && product.colors.length > 0 && (
              <ColorPicker
                colors={product.colors}
                selectedColor={selectedColor}
                onColorSelect={setSelectedColor}
              />
            )}
          </div>

          {/* Calculator section */}
          <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Arvuta hind</h2>

            <div className="space-y-3 sm:space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Kogus</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Sisestage soovitud kogus"
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Trüki tüüp</label>
                <select
                  value={printType}
                  onChange={(e) => setPrintType(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
                >
                  <option value="without">Ilma trükita</option>
                  <option value="with">Trükiga</option>
                </select>
              </div>

              {printType === "with" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Värvide arv</label>
                  <select
                    value={colorCount.toString()}
                    onChange={(e) => setColorCount(parseInt(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                      <option key={count} value={count.toString()}>
                        {count} värv{count > 1 ? 'i' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="pt-3 border-t">
                {!pricingLoading && priceResult && (
                  <>
                    <div className="space-y-1 text-xs sm:text-sm text-gray-600">
                      {priceResult.breakdown.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Koguse allahindlus:</span>
                          <span>-€{priceResult.breakdown.discount.toFixed(2)}</span>
                        </div>
                      )}
                      {priceResult.printCost > 0 && (
                        <div className="flex justify-between">
                          <span>Trükikulu:</span>
                          <span>€{priceResult.printCost.toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm mt-2 pt-2 border-t">
                      <span>Hind/tk:</span>
                      <span className="font-semibold">€{priceResult.pricePerItem.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-base sm:text-lg font-bold mt-1">
                      <span>Kokku:</span>
                      <span>€{priceResult.totalPrice.toFixed(2)}</span>
                    </div>
                  </>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  * Hinnad on indikatiivsed ja ei sisalda käibemaksu
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <input
                  placeholder="Nimi*"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
                />
              </div>
              <div className="space-y-2">
                <input
                  placeholder="E-mail*"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
                />
              </div>
            </div>
            
            <input
              placeholder="Telefoninumber*"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20"
            />
            
            <textarea
              placeholder="Lisainformatsioon*"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:border-[#ea384c] focus:ring-2 focus:ring-[#ea384c] focus:ring-opacity-20 min-h-[80px] sm:min-h-[100px] resize-none"
            />

            <button 
              onClick={handleInquirySubmit}
              disabled={isSubmitting}
              className="w-full bg-[#ea384c] text-white py-3 rounded-lg hover:bg-[#d32f3f] transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Saadetakse...' : 'Küsi pakkumist'}
            </button>
            
            {submitMessage && (
              <div className={`text-center text-sm p-3 rounded-lg ${
                submitMessage.includes('ebaõnnestus') || submitMessage.includes('täitke') || submitMessage.includes('korrektne')
                  ? 'bg-red-100 text-red-700 border border-red-200'
                  : 'bg-green-100 text-green-700 border border-green-200'
              }`}>
                {submitMessage}
              </div>
            )}
            
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              Tellimus läheb töösse ainult peale pakkumise ja digitaalse mustandi kinnitust.
            </p>
          </div>
        </div>
      </div>

      <div className="my-12">
        <ProductTechnicalDetails product={product} />
      </div>

      <OrderingFAQSection />
      <OrderingFAQStructuredData />
    </div>
  );
}
