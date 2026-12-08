'use client';

import { useEffect, useState } from 'react';
import { SITE_URL, absolutePageUrl, absoluteProductUrl } from '@/lib/site'
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { usePricing } from '@/hooks/usePricing';
import ColorPicker from '@/components/product/ColorPicker';
import { ProductBadge, BadgeType } from '@/components/product/ProductBadge';
import ProductTechnicalDetails from '@/components/product/ProductTechnicalDetails';
import OrderingFAQSection from '@/components/seo/OrderingFAQSection';
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb';
import SmartImage from '@/components/ui/SmartImage';
import FileUploadField from '@/components/ui/FileUploadField';
import { getFiUi, hrefPath, isLocalizedMarket, productHref } from '@/lib/market'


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
  color_labels?: Record<string, string>;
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

type RelatedProduct = {
  id: string
  name: string
  slug: string
  image_url?: string
  image?: string
  base_price?: number
  type?: string
}

interface ProductDetailClientProps {
  initialProduct?: Product | null
  relatedProducts?: RelatedProduct[]
}

function categoryFromType(type?: string) {
  const fi = isLocalizedMarket()
  const ui = fi ? getFiUi() : null
  switch (type) {
    case 'cotton_bag':
    case 'cotton':
      return { name: ui?.catalog.cottonFallback || 'Riidest kotid', href: '/riidest-kotid' }
    case 'paper_bag':
    case 'paper':
      return { name: ui?.catalog.paperFallback || 'Paberkotid', href: '/paberkotid' }
    case 'drawstring_bag':
    case 'drawstring':
      return { name: ui?.catalog.drawstringFallback || 'Nööriga kotid', href: '/nooriga-kotid' }
    case 'shoebag':
    case 'shoe_bag':
      return { name: ui?.catalog.shoeFallback || 'Sussikotid', href: '/sussikotid' }
    default:
      return null
  }
}

export default function ProductDetailClient({
  initialProduct,
  relatedProducts = [],
}: ProductDetailClientProps) {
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
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitMessage, setSubmitMessage] = useState<string>("");
  
  // Use the pricing system
  const { calculatePrice, loading: pricingLoading, quantityMultipliers } = usePricing();

  // Handle inquiry form submission
  const handleInquirySubmit = async () => {
    const fi = isLocalizedMarket()
    const ui = fi ? getFiUi() : null
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim() || name.trim().length < 2) {
      setSubmitMessage(ui?.productDetail.validationName || "Palun täitke kõik väljad.");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    if (!email.trim() || !emailRegex.test(email)) {
      setSubmitMessage(ui?.productDetail.validationEmail || "Palun sisestage korrektne e-posti aadress.");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    if (!phone.trim() || phone.trim().length < 5) {
      setSubmitMessage(ui?.productDetail.validationPhone || "Palun sisestage korrektne telefoninumber.");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    if (!message.trim() || message.trim().length < 10) {
      setSubmitMessage(ui?.productDetail.validationMessage || "Palun täitke kõik väljad.");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Calculate current pricing
      const currentPrice = calculatePrice({
        basePrice: product?.base_price || 0,
        quantity: parseInt(quantity),
        size: selectedSize,
        withPrint: printType === 'with',
        colorCount,
        productType: product?.type,
        product
      });

      const body = new FormData();
      body.append('type', 'product');
      body.append(
        'payload',
        JSON.stringify({
          name,
          email,
          phone,
          message,
          sourcePage: window.location.href,
          product,
          quantity: parseInt(quantity),
          size: selectedSize,
          color: selectedColor,
          printType: printType === 'with' ? 'with_print' : 'without_print',
          printDetails:
            printType === 'with'
              ? (fi
                  ? (colorCount === 1
                      ? getFiUi().product.colorsCountOne
                      : getFiUi().product.colorsCountMany
                    ).replace('{n}', String(colorCount))
                  : `${colorCount} värv trükk`)
              : undefined,
          unitPrice: currentPrice.pricePerItem,
          totalPrice: currentPrice.totalPrice,
          printCost: currentPrice.printCost,
        })
      );
      files.forEach((file) => body.append('files', file));

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        body,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitMessage(
          isLocalizedMarket()
            ? getFiUi().contactForm.success
            : "Päring saadetud! Võtame teiega peagi ühendust."
        );
        // Clear form
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setFiles([]);
        setTimeout(() => setSubmitMessage(""), 5000);
      } else {
        throw new Error(result.error || 'Failed to send inquiry');
      }
    } catch (error) {
      console.error('Error sending inquiry:', error);
      setSubmitMessage(
        isLocalizedMarket()
          ? getFiUi().contactForm.error
          : "Päringu saatmine ebaõnnestus. Palun proovige uuesti."
      );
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
      } else if (product.main_color && product.color_images && product.color_images[product.main_color]) {
        newImage = product.color_images[product.main_color];
      } else if (selectedSize && product.size_images && product.size_images[selectedSize]) {
        newImage = product.size_images[selectedSize];
      } else if (product.image || product.image_url) {
        newImage = product.image || product.image_url;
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
    if (product?.color_labels?.[colorValue]) return product.color_labels[colorValue];
    if (product?.color_labels?.[colorValue.toLowerCase()]) {
      return product.color_labels[colorValue.toLowerCase()];
    }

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
    if (!url) return '/categories/riidest-kotid.png';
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
      <div className="min-h-screen bg-white">
        <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
          <div className="animate-pulse">
            <div className="mb-6 h-4 w-1/3 rounded bg-canvas" />
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div className="aspect-square rounded-2xl bg-canvas" />
              <div className="space-y-4">
                <div className="h-8 w-3/4 rounded bg-canvas" />
                <div className="h-4 w-full rounded bg-canvas" />
                <div className="h-4 w-full rounded bg-canvas" />
                <div className="h-4 w-2/3 rounded bg-canvas" />
                <div className="h-28 w-full rounded-2xl bg-canvas" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container-custom pb-14 pt-6 text-center md:pb-16 md:pt-8">
          <h2 className="mb-3 text-2xl font-semibold text-ink">
            {isLocalizedMarket() ? getFiUi().common.notFoundProductTitle : 'Toodet ei leitud'}
          </h2>
          <p className="mb-8 text-ink-soft">
            {isLocalizedMarket()
              ? getFiUi().common.notFoundProductBody
              : 'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi tooteid.'}
          </p>
          <Link href={hrefPath('/tooted')} className="btn-primary">
            {isLocalizedMarket() ? getFiUi().common.backToProducts : 'Tagasi toodete juurde'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
        <WorkingBreadcrumb
          items={[
            { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : 'Avaleht', url: SITE_URL },
            { name: isLocalizedMarket() ? getFiUi().common.breadcrumbProducts : 'Tooted', url: absolutePageUrl('/tooted') },
            ...(categoryFromType(product.type)
              ? [
                  {
                    name: categoryFromType(product.type)!.name,
                    url: absolutePageUrl(categoryFromType(product.type)!.href),
                  },
                ]
              : []),
            { name: product.name, url: absoluteProductUrl(product.slug) },
          ]}
          className="mb-6 md:mb-8"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-canvas">
              {selectedImage && (
                <SmartImage
                  src={processImageUrl(selectedImage)}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={65}
                />
              )}
            </div>

            {unifiedThumbnails.length > 0 && (
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {unifiedThumbnails.map(({ url, key, label }) => {
                  const isSelected = selectedImage === url;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedImage(url)}
                      className={`relative h-12 w-12 overflow-hidden rounded-xl border bg-canvas transition-colors sm:h-14 sm:w-14 md:h-16 md:w-16 ${
                        isSelected
                          ? 'border-accent ring-2 ring-accent/30'
                          : 'border-line hover:border-accent/40'
                      }`}
                    >
                      <SmartImage
                        src={processImageUrl(url)}
                        alt={label ? `${product.name} ${label}` : product.name}
                        fill
                        sizes="64px"
                        quality={55}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                {product.name}
              </h1>

              {product.model && (
                <p className="mt-1.5 text-sm text-ink-soft sm:text-base">
                  {isLocalizedMarket() ? getFiUi().product.model : 'Mudel'}: {product.model}
                </p>
              )}

              {product.badges && product.badges.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <ProductBadge key={badge} type={badge as BadgeType} />
                  ))}
                </div>
              )}
            </div>

            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-soft sm:text-base">
              {product.description}
            </p>

            <div className="space-y-4">
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <label className="field-label" htmlFor="product-size">
                    {isLocalizedMarket() ? getFiUi().product.size : 'Suurus'}
                  </label>
                  <select
                    id="product-size"
                    value={selectedSize || ''}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="field-input"
                  >
                    <option value="">{isLocalizedMarket() ? getFiUi().product.chooseSize : 'Vali suurus'}</option>
                    {product.sizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {product.colors && product.colors.length > 0 && (
                <ColorPicker
                  colors={product.colors}
                  selectedColor={selectedColor}
                  onColorSelect={setSelectedColor}
                  colorLabels={product.color_labels}
                />
              )}
            </div>

            {/* Price calculator */}
            <div className="rounded-2xl border border-line bg-canvas p-4 sm:p-5">
              <h2 className="mb-4 text-base font-semibold text-ink sm:text-lg">
                {isLocalizedMarket() ? getFiUi().product.calculatePrice : 'Arvuta hind'}
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="field-label" htmlFor="product-quantity">
                    {isLocalizedMarket() ? getFiUi().product.quantity : 'Kogus'}
                  </label>
                  <input
                    id="product-quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={isLocalizedMarket() ? getFiUi().product.qtyPlaceholder : 'Sisestage soovitud kogus'}
                    className="field-input"
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="product-print-type">
                    {isLocalizedMarket() ? getFiUi().product.printType : 'Trüki tüüp'}
                  </label>
                  <select
                    id="product-print-type"
                    value={printType}
                    onChange={(e) => setPrintType(e.target.value)}
                    className="field-input"
                  >
                    <option value="without">{isLocalizedMarket() ? getFiUi().product.noPrint : 'Ilma trükita'}</option>
                    <option value="with">{isLocalizedMarket() ? getFiUi().product.withPrint : 'Trükiga'}</option>
                  </select>
                </div>

                {printType === 'with' && (
                  <div>
                    <label className="field-label" htmlFor="product-color-count">
                      {isLocalizedMarket() ? getFiUi().product.colors : 'Värvide arv'}
                    </label>
                    <select
                      id="product-color-count"
                      value={colorCount.toString()}
                      onChange={(e) => setColorCount(parseInt(e.target.value))}
                      className="field-input"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                        <option key={count} value={count.toString()}>
                          {isLocalizedMarket()
                            ? (count === 1
                                ? getFiUi().product.colorsCountOne
                                : getFiUi().product.colorsCountMany
                              ).replace('{n}', String(count))
                            : `${count} värv${count > 1 ? 'i' : ''}`}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="border-t border-line pt-3">
                  {!pricingLoading && priceResult && (
                    <>
                      <div className="space-y-1 text-xs text-ink-soft sm:text-sm">
                        {priceResult.breakdown.discount > 0 && (
                          <div className="flex justify-between text-accent">
                            <span>
                              {isLocalizedMarket() ? getFiUi().product.quantityDiscount : 'Koguse allahindlus'}:
                            </span>
                            <span>-€{priceResult.breakdown.discount.toFixed(2)}</span>
                          </div>
                        )}
                        {priceResult.printCost > 0 && (
                          <div className="flex justify-between">
                            <span>
                              {isLocalizedMarket() ? getFiUi().product.printCost : 'Trükikulu'}:
                            </span>
                            <span>€{priceResult.printCost.toFixed(2)}</span>
                          </div>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-xs text-ink-soft sm:text-sm">
                        <span>{isLocalizedMarket() ? getFiUi().product.pricePerItem : 'Hind/tk'}:</span>
                        <span className="font-semibold text-ink">
                          €{priceResult.pricePerItem.toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-base font-semibold text-ink sm:text-lg">
                        <span>{isLocalizedMarket() ? getFiUi().product.total : 'Kokku'}:</span>
                        <span>€{priceResult.totalPrice.toFixed(2)}</span>
                      </div>
                    </>
                  )}
                  <p className="mt-2 text-xs text-muted">
                    {isLocalizedMarket()
                      ? getFiUi().product.priceNote
                      : '* Hinnad on indikatiivsed ja ei sisalda käibemaksu'}
                  </p>
                </div>
              </div>
            </div>

            {/* Inquiry form */}
            <div className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  placeholder={isLocalizedMarket() ? getFiUi().contactForm.name : 'Nimi*'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="field-input"
                />
                <input
                  placeholder={isLocalizedMarket() ? getFiUi().contactForm.email : 'E-mail*'}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field-input"
                />
              </div>

              <input
                placeholder={isLocalizedMarket() ? getFiUi().contactForm.phone : 'Telefoninumber*'}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="field-input"
              />

              <textarea
                placeholder={isLocalizedMarket() ? getFiUi().contactForm.message : 'Lisainformatsioon*'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="field-input min-h-[100px] resize-none"
              />

              <FileUploadField
                files={files}
                onChange={setFiles}
                label={isLocalizedMarket() ? getFiUi().product.addFiles : 'Lisa failid (logo, makett, joonis)'}
              />

              <button
                type="button"
                onClick={handleInquirySubmit}
                disabled={isSubmitting}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? (isLocalizedMarket() ? getFiUi().productDetail.sending : 'Saadetakse...')
                  : (isLocalizedMarket() ? getFiUi().common.requestQuote : 'Küsi pakkumist')}
              </button>

              {submitMessage && (
                <div
                  className={`rounded-xl border px-3 py-2.5 text-center text-sm ${
                    submitMessage.includes('ebaõnnestus') ||
                    submitMessage.includes('täitke') ||
                    submitMessage.includes('korrektne') ||
                    submitMessage.includes('epäonnistui') ||
                    submitMessage.includes('oltava') ||
                    submitMessage.includes('kelvollinen')
                      ? 'border-accent/30 bg-accent-soft text-accent'
                      : 'border-line bg-canvas text-ink'
                  }`}
                >
                  {submitMessage}
                </div>
              )}

              <p className="text-center text-xs leading-relaxed text-muted">
                {isLocalizedMarket()
                  ? getFiUi().product.orderNote
                  : 'Tellimus läheb töösse ainult peale pakkumise ja digitaalse mustandi kinnitust.'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12">
          <ProductTechnicalDetails product={product} />
        </div>

        <OrderingFAQSection />

        {relatedProducts.length > 0 ? (
          <section className="mt-12 md:mt-14">
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {isLocalizedMarket()
                ? getFiUi().productDetail.relatedProducts
                : 'Seotud tooted'}
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={productHref(item.slug_et || item.slug)}
                  className="card-lift group overflow-hidden rounded-2xl border border-line bg-canvas"
                >
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <SmartImage
                      src={processImageUrl(item.image || item.image_url || '')}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      quality={60}
                      objectFit="contain"
                      className="p-3"
                    />
                  </div>
                  <div className="border-t border-line px-3 py-3">
                    <h3 className="line-clamp-2 text-sm font-semibold text-ink">{item.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
