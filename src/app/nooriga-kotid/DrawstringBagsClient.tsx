'use client';

import { useState, useEffect } from 'react';
import { SITE_URL, absolutePageUrl, absoluteProductUrl } from '@/lib/site'
import Link from 'next/link';
import SmartImage from '@/components/ui/SmartImage';
import { supabase } from '@/lib/supabase';
import { usePricing } from '@/hooks/usePricing';
import FAQSection from '@/components/sections/FAQSection';
import GuaranteesSection from '@/components/sections/GuaranteesSection';
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb';
import PageShell, { PageHero } from '@/components/ui/PageShell';
import SizeIndicator from '@/components/product/SizeIndicator';
import ItemListSchema from '@/components/seo/ItemListSchema';
import FAQSchema from '@/components/seo/FAQSchema';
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

interface Product {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  image?: string;
  slug: string;
  type: string;
  base_price: number;
  from_price?: number;
  colors?: string[];
  color_images?: Record<string, string>;
  main_color?: string;
  size_multipliers?: Record<string, number>;
  priority?: number;
  model?: string | number;
  additional_images?: string[];
}

interface ProductPageContent {
  drawstring_bag_title?: string;
  drawstring_bag_description?: string;
  drawstring_bag_highlight?: string;
}

type DrawstringBagsClientProps = {
  initialProducts?: any[];
  initialHeader?: string;
  initialHeaderHighlight?: string;
  initialDescription?: string;
};

const DrawstringBagsClient = ({
  initialProducts = [],
  initialHeader = "Nööriga kotid",
  initialHeaderHighlight = "Nööriga",
  initialDescription = "Praktilised nööriga kotid brändinguks ja spordiks.",
}: DrawstringBagsClientProps) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  
  // Content state
  const [pageContent, setPageContent] = useState<ProductPageContent>({
    drawstring_bag_title: initialHeader,
    drawstring_bag_description: initialDescription,
    drawstring_bag_highlight: initialHeaderHighlight,
  });
  const [contentLoading, setContentLoading] = useState(false);
  
  // Pricing hook
  const { calculateMinimumPrice } = usePricing();

  // Fetch page content from Supabase
  useEffect(() => {
    if (initialHeader) {
      setContentLoading(false);
      return;
    }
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
          if (isLocalizedMarket()) {
            setPageContent({
              drawstring_bag_title: cmsValue('product_pages', 'drawstring_bag_title', ''),
              drawstring_bag_description: cmsValue('product_pages', 'drawstring_bag_description', ''),
              drawstring_bag_highlight: cmsValue('product_pages', 'drawstring_bag_highlight', ''),
            })
          } else {
            contentData.forEach((item: any) => {
              if (item.key === 'drawstring_bag_title') content.drawstring_bag_title = item.value
              if (item.key === 'drawstring_bag_description') content.drawstring_bag_description = item.value
              if (item.key === 'drawstring_bag_highlight') content.drawstring_bag_highlight = item.value
            })
            setPageContent(content)
          }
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
    if (initialProducts.length > 0) {
      setLoading(false);
      return;
    }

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
          setProducts(localizeProducts(productsData) as Product[]);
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
      <PageShell>
        <div className="py-24 text-center text-muted">{isLocalizedMarket() ? getFiUi().common.loadingProducts : "Laen tooteid..."}</div>
      </PageShell>
    );
  }

  if (error) {
    return (
      <PageShell>
        <div className="rounded-2xl border border-line bg-canvas px-6 py-16 text-center">
          <p className="mb-4 text-accent">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary px-4 py-2 text-sm"
          >
            {isLocalizedMarket() ? getFiUi().common.tryAgain : 'Proovi uuesti'}
          </button>
        </div>
      </PageShell>
    );
  }

  const localized = isLocalizedMarket()
  const header =
    pageContent.drawstring_bag_title ||
    (localized
      ? cmsValue('product_pages', 'drawstring_bag_title', '') || getFiUi().catalog.drawstringFallback
      : 'Nööriga kotid')
  const headerHighlight =
    pageContent.drawstring_bag_highlight ||
    (localized ? cmsValue('product_pages', 'drawstring_bag_highlight', '') : '')
  const description =
    pageContent.drawstring_bag_description ||
    (localized
      ? cmsValue('product_pages', 'drawstring_bag_description', '')
      : 'Mugavad nööriga kotid spordivahenditele ja väikestele esemetele. Kerged, vastupidavad ja lihtsad kasutada.')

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

  return (
    <PageShell>
      <>
        <ItemListSchema
          name={`${header} ${isLocalizedMarket() ? getFiUi().catalog.schemaProductsSuffix : "- tooted"}`}
          description={
            localized
              ? getFiUi().catalog.drawstringFallback
              : 'Valik mugavaid nööriga kotte personaliseeritud trükiga'
          }
          url={absolutePageUrl('/nooriga-kotid')}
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

        {(() => {
          const cmsFaqs = getCategoryFaqsFromCms('drawstring_bag')
          const faqs =
            cmsFaqs.length > 0
              ? cmsFaqs
              : localized
                ? []
                : [
                    {
                      question: 'Millised materjalid on saadaval?',
                      answer: 'Saadaval on erinevad materjalid: puuvill, polüester, nonwoven ja jute.',
                    },
                    {
                      question: 'Kas nööriga kotid on reguleeritavad?',
                      answer:
                        'Jah, kotid on varustatud reguleeritavate nööridega, mis muudab kandmise mugavaks.',
                    },
                    {
                      question: 'Millised on trükivõimalused nööriga kottidel?',
                      answer: 'Saame trükkida logosid, tekste ja kujundeid erinevatel meetoditel.',
                    },
                    {
                      question: 'Kas nööriga kotid sobivad lastele?',
                      answer:
                        'Jah, nööriga kotid on suurepärane valik lastele - need on kerged, ohutud ja lihtsad kasutada.',
                    },
                    {
                      question: 'Millised suurused on saadaval?',
                      answer: 'Pakume erinevaid suurusi vastavalt vajadusele.',
                    },
                  ]
          return faqs.length > 0 ? <FAQSchema faqs={faqs} /> : null
        })()}
      </>

      <WorkingBreadcrumb
        items={[
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : 'Avaleht', url: SITE_URL },
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbProducts : 'Tooted', url: absolutePageUrl('/tooted') },
          { name: header, url: absolutePageUrl('/nooriga-kotid') }
        ]}
      />

      <PageHero
        eyebrow={isLocalizedMarket() ? getFiUi().catalog.eyebrow : 'Tooted'}
        title={titleNode}
        description={description}
      />

      <div className="mb-4 rounded-2xl border border-line bg-white p-4">
        <input
          type="text"
          placeholder={isLocalizedMarket() ? getFiUi().common.searchProducts : "Otsi tooteid..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="field-input"
        />
      </div>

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

      {filteredProducts.length > 0 ? (
        <div>
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {isLocalizedMarket() ? getFiUi().catalog.productRangeDrawstring : "Nööriga kotid – tootevalik"}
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
        </div>
      )}

      <FAQSection category="drawstring" />
      <GuaranteesSection />
    </PageShell>
  );
};

export default DrawstringBagsClient;
