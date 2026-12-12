'use client'

import React, { useState, useEffect } from "react";
import { SITE_URL, absolutePageUrl, absoluteProductUrl } from '@/lib/site'
import { supabase } from "@/lib/supabase";
import WorkingBreadcrumb from "@/components/ui/WorkingBreadcrumb";
import PageShell, { PageHero } from "@/components/ui/PageShell";
import Link from "next/link";
import SmartImage from "@/components/ui/SmartImage";
import { usePricing } from "@/hooks/usePricing";
import FAQSection from "@/components/sections/FAQSection";
import GuaranteesSection from "@/components/sections/GuaranteesSection";
import SizeIndicator from "@/components/product/SizeIndicator";
import ItemListSchema from "@/components/seo/ItemListSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import {
  cmsValue,
  defaultColorLabel,
  getCategoryFaqsFromCms,
  getFiUi,
  hrefPath,
  isLocalizedMarket,
  localizeContentRows,
  localizeProducts,
  productHref,
} from '@/lib/market'
import { productImageUrls } from '@/lib/productMedia'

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
  from_price?: number;
  color_images?: Record<string, string>;
  main_color?: string;
  size_multipliers?: Record<string, number>;
  priority?: number;
  additional_images?: string[];
  slug_et?: string;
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

type CottonBagsClientProps = {
  initialProducts?: Product[];
  initialHeader?: string;
  initialHeaderHighlight?: string;
  initialDescription?: string;
};

const CottonBagsClient = ({
  initialProducts = [],
  initialHeader = "Riidest Kotid",
  initialHeaderHighlight = "Riidest",
  initialDescription = "Kvaliteetsed riidest kotid erinevate suuruste ja värvidega. Ideaalne brändinguks ja igapäevaseks kasutamiseks.",
}: CottonBagsClientProps) => {
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  
  // Dynamic content state
  const [header, setHeader] = useState(initialHeader);
  const [headerHighlight, setHeaderHighlight] = useState(initialHeaderHighlight);
  const [description, setDescription] = useState(initialDescription);
  
  // Pricing hook
  const { calculateMinimumPrice } = usePricing();

  // Fetch products/content only if server did not provide products
  useEffect(() => {
    if (initialProducts.length > 0) {
      setLoading(false);
      return;
    }
    const fetchData = async () => {
      setLoading(true);
      const fi = isLocalizedMarket();
      const ui = fi ? getFiUi() : null;

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("type", "cotton_bag")
        .order("priority", { ascending: true });

      if (error) {
        console.error('Error fetching cotton products:', error);
      }

      const productsData = localizeProducts(data || []) as Product[];
      setProducts(productsData);
      setFilteredProducts(productsData);

      const { data: contentData } = await supabase
        .from("website_content")
        .select("key, value")
        .eq("page", "product_pages");

      if (fi) {
        setHeader(
          cmsValue('product_pages', 'cotton_bag_title', '') ||
            initialHeader ||
            ui!.catalog.cottonFallback
        );
        setHeaderHighlight(
          cmsValue('product_pages', 'cotton_bag_highlight', '') || initialHeaderHighlight || ''
        );
        setDescription(
          cmsValue('product_pages', 'cotton_bag_description', '') || initialDescription || ''
        );
      } else {
        const rows = localizeContentRows(
          (contentData || []).map((row: { key: string; value?: string }) => ({
            ...row,
            page: 'product_pages',
          }))
        );
        const get = (key: string, fallback: string) =>
          rows.find((row) => row.key === key)?.value || fallback;

        setHeader(get('cotton_bag_title', initialHeader || 'Riidest Kotid'));
        setHeaderHighlight(get('cotton_bag_highlight', initialHeaderHighlight || 'Riidest'));
        setDescription(
          get(
            'cotton_bag_description',
            initialDescription ||
              'Kvaliteetsed riidest kotid erinevate suuruste ja värvidega. Ideaalne brändinguks ja igapäevaseks kasutamiseks.'
          )
        );
      }

      setLoading(false);
    };

    fetchData();
  }, [initialProducts.length, initialHeader, initialHeaderHighlight, initialDescription]);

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
    return (
      <PageShell>
        <div className="py-24 text-center text-muted">
          {isLocalizedMarket() ? getFiUi().common.loadingProducts : 'Laen tooteid...'}
        </div>
      </PageShell>
    );
  }

  const titleNode =
    headerHighlight && header.includes(headerHighlight) ? (
      <>
        {header.split(headerHighlight)[0]}
        <span className="text-accent">{headerHighlight}</span>
        {header.split(headerHighlight)[1]}
      </>
    ) : (
      header
    );

  const cmsFaqs = getCategoryFaqsFromCms('cotton_bag')
  const categoryFaqs =
    cmsFaqs.length > 0
      ? cmsFaqs
      : isLocalizedMarket()
        ? []
        : [
            {
              question: 'Millised on puuvillakottide peamised eelised?',
              answer: 'Puuvillakotid on vastupidavad, keskkonnasõbralikud ja korduvkasutatavad.',
            },
            {
              question: 'Kas puuvillakotte saab pesta?',
              answer: 'Jah, puuvillakotte saab pesta masinpesu või käsitsi.',
            },
            {
              question: 'Millised trükkimeetodid sobivad puuvillakottidele?',
              answer: 'Sobivad siiditrükk, termotransfer ja brodeeritus.',
            },
            {
              question: 'Kui kaua kestab puuvillakottide tellimine?',
              answer: 'Tootmisaeg on 7-14 tööpäeva, sõltuvalt kogusest.',
            },
            {
              question: 'Mis on minimaalne tellimiskogus?',
              answer: 'Minimaalne kogus on tavaliselt 50 tükki.',
            },
          ]

  return (
    <PageShell>
      {/* Structured Data */}
      <>
        <ItemListSchema
          name={`${header || (isLocalizedMarket() ? getFiUi().catalog.cottonFallback : "Riidest kotid")} ${isLocalizedMarket() ? getFiUi().catalog.schemaProductsSuffix : "- tooted"}`}
          description={
            isLocalizedMarket()
              ? getFiUi().catalog.cottonFallback
              : 'Valik kvaliteetseid riidest kotte personaliseeritud trükiga'
          }
          url={absolutePageUrl('/riidest-kotid')}
          items={filteredProducts?.map(product => ({
            name: product.name,
            url: absoluteProductUrl(product.slug),
            image: productImageUrls(product),
            description: product.description,
            price: product.base_price,
            currency: "EUR",
            sku: product.model != null ? String(product.model) : undefined,
          })) || []}
        />

        {categoryFaqs.length > 0 ? <FAQSchema faqs={categoryFaqs} /> : null}
      </>

      <WorkingBreadcrumb
        items={[
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : 'Avaleht', url: SITE_URL },
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbProducts : 'Tooted', url: absolutePageUrl('/tooted') },
          { name: header || (isLocalizedMarket() ? getFiUi().catalog.cottonFallback : 'Riidest kotid'), url: absolutePageUrl('/riidest-kotid') }
        ]}
      />

      <PageHero
        eyebrow={isLocalizedMarket() ? getFiUi().catalog.eyebrow : 'Tooted'}
        title={titleNode}
        description={description}
      />

      {/* Search */}
      <div className="mb-4 rounded-2xl border border-line bg-white p-4">
        <input
          type="text"
          placeholder={isLocalizedMarket() ? getFiUi().common.searchProducts : "Otsi tooteid..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="field-input"
        />
      </div>

      {/* Filters */}
      <div className="mb-8 rounded-2xl border border-line bg-canvas p-4 sm:p-6">
        {(selectedMaterial !== "all" || selectedColor !== "all" || selectedSize !== "all" || searchTerm) && (
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedMaterial("all");
                setSelectedColor("all");
                setSelectedSize("all");
              }}
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              {isLocalizedMarket() ? getFiUi().common.filtersClear : 'Tühjenda filtrid'}
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <label className="field-label">{isLocalizedMarket() ? getFiUi().product.material : "Materjal"}</label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="field-input"
            >
              <option value="all">{isLocalizedMarket() ? getFiUi().catalog.allMaterials : "Kõik materjalid"}</option>
              {materials.map(material => (
                <option key={material} value={material}>{material}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="field-label">{isLocalizedMarket() ? getFiUi().product.color : "Värv"}</label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="field-input"
            >
              <option value="all">{isLocalizedMarket() ? getFiUi().catalog.allColors : "Kõik värvid"}</option>
              {colors.map(color => (
                <option key={color} value={color}>{defaultColorLabel(color)}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="field-label">{isLocalizedMarket() ? getFiUi().product.size : "Suurus"}</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="field-input"
            >
              <option value="all">{isLocalizedMarket() ? getFiUi().catalog.allSizes : "Kõik suurused"}</option>
              {sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="field-label">{isLocalizedMarket() ? getFiUi().product.sort : "Sorteeri"}</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="field-input"
            >
              <option value="popular">{isLocalizedMarket() ? getFiUi().product.sortPopular : "Populaarsed"}</option>
              <option value="name">{isLocalizedMarket() ? getFiUi().catalog.sortName : 'Nimi A-Z'}</option>
              <option value="newest">{isLocalizedMarket() ? getFiUi().product.sortNewest : "Uusimad"}</option>
              <option value="oldest">{isLocalizedMarket() ? getFiUi().product.sortOldest : "Vanimad"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div>
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {isLocalizedMarket() ? getFiUi().catalog.productRangeCotton : "Riidest kotid – tootevalik"}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-5">
          {filteredProducts.map((product, index) => {
            const mainImage = product.main_color && product.color_images && product.color_images[product.main_color]
              ? product.color_images[product.main_color]
              : product.image || product.image_url || '/placeholder.svg';

            let imageUrl = mainImage;
            if (imageUrl.includes('supabase.co') || imageUrl.startsWith('products/')) {
              if (imageUrl.startsWith('products/')) {
                imageUrl = `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${imageUrl.replace('products/', '')}`;
              } else if (!imageUrl.startsWith('https://')) {
                imageUrl = `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/${imageUrl.split('/').slice(1).join('/')}`;
              }
            }

            const truncatedDescription = product.description
              ? product.description.split(' ').slice(0, 8).join(' ') + (product.description.split(' ').length > 8 ? '...' : '')
              : '';

            const availableColors = product.color_images ? Object.keys(product.color_images) : (product.colors || []);
            const minimumPrice =
              product.from_price ??
              calculateMinimumPrice(product.base_price || 0, product.type);

            return (
              <Link
                key={product.id}
                href={productHref(product.slug_et || product.slug)}
                className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-canvas">
                  <SmartImage src={imageUrl} alt={product.name} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" quality={60} priority={index < 4} />
                </div>

                <div className="flex flex-grow flex-col p-4">
                  <h3 className="mb-2 line-clamp-2 text-base font-semibold leading-tight text-ink sm:text-lg">
                    {product.name}
                  </h3>
                  <p className="mb-3 flex-grow text-xs leading-relaxed text-ink-soft sm:text-sm">
                    {truncatedDescription}
                  </p>

                  {availableColors.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-1">
                      {availableColors.slice(0, 5).map((color, index) => (
                        <div
                          key={index}
                          className="h-3 w-3 rounded-full border border-line sm:h-4 sm:w-4"
                          style={{ backgroundColor: getColorStyle(color) }}
                          title={defaultColorLabel(color)}
                        />
                      ))}
                      {availableColors.length > 5 && (
                        <div className="flex h-3 w-3 items-center justify-center rounded-full border border-line bg-canvas text-xs text-muted sm:h-4 sm:w-4">
                          +{availableColors.length - 5}
                        </div>
                      )}
                    </div>
                  )}

                  {product.sizes && product.sizes.length > 0 && (
                    <SizeIndicator
                      sizes={product.sizes}
                      maxVisible={3}
                      className="mb-2"
                    />
                  )}

                  <div className="mt-auto">
                    {minimumPrice ? (
                      <p className="text-sm font-semibold text-accent sm:text-base">
                        {(isLocalizedMarket() ? getFiUi().common.fromPrice : "Alates €{price}").replace("{price}", minimumPrice.toFixed(2))}
                      </p>
                    ) : (
                      <p className="text-sm font-medium text-muted sm:text-base">
                        {isLocalizedMarket() ? getFiUi().common.requestQuote : "Küsi pakkumist"}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-canvas px-6 py-16 text-center">
          <p className="text-base text-ink-soft">
            {searchTerm || selectedMaterial !== "all" || selectedColor !== "all" || selectedSize !== "all"
              ? (isLocalizedMarket() ? getFiUi().product.noProductsFilters : "Tooteid ei leitud valitud filtritega")
              : (isLocalizedMarket() ? getFiUi().product.noProducts : "Hetkel pole tooteid saadaval")}
          </p>
          {(searchTerm || selectedMaterial !== "all" || selectedColor !== "all" || selectedSize !== "all") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedMaterial("all");
                setSelectedColor("all");
                setSelectedSize("all");
              }}
              className="mt-4 text-sm font-medium text-accent hover:text-accent-hover"
            >
              {isLocalizedMarket() ? getFiUi().common.filtersClear : 'Tühjenda filtrid'}
            </button>
          )}
        </div>
      )}

      <FAQSection category="cotton" />
      <GuaranteesSection />
    </PageShell>
  );
};

export default CottonBagsClient;
