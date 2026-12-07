'use client'

import React, { useState, useEffect } from "react";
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
import { getFiUi, hrefPath, isFiMarket, localizeContentRows, localizeProducts, productHref } from '@/lib/market'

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

  // Fetch products and content only if server did not provide them
  useEffect(() => {
    if (initialProducts.length > 0) {
      setLoading(false);
      return;
    }
    const fetchData = async () => {
      setLoading(true);
      
      // First, let's check what types exist in products table
      const { data: allProducts, error: allProductsError } = await supabase
        .from("products")
        .select("type")
        .not("type", "is", null);
      
      
      // Let's also check what products exist and their types
      const { data: allProductsWithDetails } = await supabase
        .from("products")
        .select("id, name, type, colors, color_images")
        .limit(10);
      

      // Fetch products where type is cotton_bag (riidest-kotid)
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("type", "cotton_bag")
        .order("priority", { ascending: true });
      
      let productsData = null;
      if (data && data.length > 0) {
        productsData = data;
      } else {
      }

      // If no cotton_bag products found, set empty array
      if (!productsData || productsData.length === 0) {
        productsData = [];
      }

      if (productsData) {
        setProducts(localizeProducts(productsData) as Product[]);
        setFilteredProducts(productsData);
      }

      // Fetch page content from product_pages (like design-styles-reference)
      const { data: contentData } = await supabase
        .from("website_content")
        .select("key, value")
        .eq("page", "product_pages");

      if (contentData) {
        
        // Get cotton_bag content specifically
        const cottonBagTitle = contentData.find((row: any) => row.key === "cotton_bag_title")?.value;
        const cottonBagDescription = contentData.find((row: any) => row.key === "cotton_bag_description")?.value;
        const cottonBagHighlight = contentData.find((row: any) => row.key === "cotton_bag_highlight")?.value;
        

        setHeader(cottonBagTitle || "Riidest Kotid");
        setHeaderHighlight(cottonBagHighlight || "Riidest");
        setDescription(cottonBagDescription || "Kvaliteetsed riidest kotid erinevate suuruste ja värvidega. Ideaalne brändinguks ja igapäevaseks kasutamiseks.");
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
    return (
      <PageShell>
        <div className="py-24 text-center text-muted">Laadimine...</div>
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

  return (
    <PageShell>
      {/* Structured Data */}
      <>
        <ItemListSchema
          name={`${header || (isFiMarket() ? getFiUi().catalog.cottonFallback : "Riidest kotid")} ${isFiMarket() ? getFiUi().catalog.schemaProductsSuffix : "- tooted"}`}
          description="Valik kvaliteetseid riidest kotte personaliseeritud trükiga"
          url="https://www.leatex.ee/riidest-kotid"
          items={filteredProducts?.map(product => ({
            name: product.name,
            url: `https://www.leatex.ee/tooted/${product.slug}`,
            image: product.image_url ? `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${product.image_url.replace('products/', '')}` : undefined,
            description: product.description,
            price: product.base_price,
            currency: "EUR"
          })) || []}
        />

        <FAQSchema faqs={isFiMarket() ? [
          { question: "Mitkä ovat puuvillakassien tärkeimmät edut?", answer: "Puuvillakassit ovat kestäviä, ympäristöystävällisiä ja uudelleenkäytettäviä." },
          { question: "Voiko puuvillakasseja pestä?", answer: "Kyllä, puuvillakasseja voi pestä koneessa tai käsin." },
          { question: "Mitkä painatusmenetelmät sopivat puuvillakasseille?", answer: "Sopivia ovat silkkipaino, lämpösiirto ja brodeeraus." },
          { question: "Kuinka kauan puuvillakassien tilaus kestää?", answer: "Tuotantoaika on 7–14 arkipäivää määrästä riippuen." },
          { question: "Mikä on minimimäärä?", answer: "Minimimäärä on yleensä 50 kappaletta." }
        ] : [
          { question: "Millised on puuvillakottide peamised eelised?", answer: "Puuvillakotid on vastupidavad, keskkonnasõbralikud ja korduvkasutatavad." },
          { question: "Kas puuvillakotte saab pesta?", answer: "Jah, puuvillakotte saab pesta masinpesu või käsitsi." },
          { question: "Millised trükkimeetodid sobivad puuvillakottidele?", answer: "Sobivad siiditrükk, termotransfer ja brodeeritus." },
          { question: "Kui kaua kestab puuvillakottide tellimine?", answer: "Tootmisaeg on 7-14 tööpäeva, sõltuvalt kogusest." },
          { question: "Mis on minimaalne tellimiskogus?", answer: "Minimaalne kogus on tavaliselt 50 tükki." }
        ]} />
      </>

      <WorkingBreadcrumb
        items={[
          { name: isFiMarket() ? getFiUi().common.breadcrumbHome : 'Avaleht', url: 'https://www.leatex.ee' },
          { name: isFiMarket() ? getFiUi().common.breadcrumbProducts : 'Tooted', url: 'https://www.leatex.ee/tooted' },
          { name: header || (isFiMarket() ? getFiUi().catalog.cottonFallback : 'Riidest kotid'), url: 'https://www.leatex.ee/riidest-kotid' }
        ]}
      />

      <PageHero
        eyebrow={isFiMarket() ? getFiUi().catalog.eyebrow : 'Tooted'}
        title={titleNode}
        description={description}
      />

      {/* Search */}
      <div className="mb-4 rounded-2xl border border-line bg-white p-4">
        <input
          type="text"
          placeholder={isFiMarket() ? getFiUi().common.searchProducts : "Otsi tooteid..."}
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
              {isFiMarket() ? getFiUi().common.filtersClear : 'Tühjenda filtrid'}
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <label className="field-label">{isFiMarket() ? getFiUi().product.material : "Materjal"}</label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="field-input"
            >
              <option value="all">{isFiMarket() ? "Kaikki materiaalit" : "Kõik materjalid"}</option>
              {materials.map(material => (
                <option key={material} value={material}>{material}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="field-label">{isFiMarket() ? getFiUi().product.color : "Värv"}</label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="field-input"
            >
              <option value="all">{isFiMarket() ? "Kaikki värit" : "Kõik värvid"}</option>
              {colors.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="field-label">{isFiMarket() ? getFiUi().product.size : "Suurus"}</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="field-input"
            >
              <option value="all">{isFiMarket() ? "Kaikki koot" : "Kõik suurused"}</option>
              {sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="field-label">{isFiMarket() ? getFiUi().product.sort : "Sorteeri"}</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="field-input"
            >
              <option value="popular">{isFiMarket() ? getFiUi().product.sortPopular : "Populaarsed"}</option>
              <option value="name">{isFiMarket() ? getFiUi().catalog.sortName : 'Nimi A-Z'}</option>
              <option value="newest">{isFiMarket() ? getFiUi().product.sortNewest : "Uusimad"}</option>
              <option value="oldest">{isFiMarket() ? getFiUi().product.sortOldest : "Vanimad"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div>
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {isFiMarket() ? getFiUi().catalog.productRangeCotton : "Riidest kotid – tootevalik"}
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
            const minimumPrice = calculateMinimumPrice(product.base_price || 0, product.type);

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
                          title={color}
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
                        {(isFiMarket() ? getFiUi().common.fromPrice : "Alates €{price}").replace("{price}", minimumPrice.toFixed(2))}
                      </p>
                    ) : (
                      <p className="text-sm font-medium text-muted sm:text-base">
                        {isFiMarket() ? getFiUi().common.requestQuote : "Küsi pakkumist"}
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
              ? (isFiMarket() ? getFiUi().product.noProductsFilters : "Tooteid ei leitud valitud filtritega")
              : (isFiMarket() ? getFiUi().product.noProducts : "Hetkel pole tooteid saadaval")}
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
              {isFiMarket() ? getFiUi().common.filtersClear : 'Tühjenda filtrid'}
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
