# 🚀 **Migration Plan: From React/Vite to Next.js with Existing Supabase Data**

## **Project Overview**
**Goal**: Migrate the existing React/Vite application to Next.js (App Router) while leveraging the comprehensive Supabase database structure we discovered.

**Current State**: 
- Reference project: React + Vite + Supabase (working)
- Database: 59 tables with rich content management system
- Content: 37 products, 192 website_content entries, 4 popular products

**Target State**: 
- Next.js 14+ with App Router
- Server-side rendering with SEO optimization
- Same Supabase backend, enhanced frontend

---

## **Phase 1: Project Setup & Foundation (Week 1)**

### **1.1 Next.js Project Initialization**
- Initialize Next.js 14+ with TypeScript
- Configure App Router structure
- Set up Tailwind CSS + shadcn/ui (same as reference)
- Configure environment variables for Supabase

### **1.2 Supabase Integration Setup**
- Install and configure `@supabase/supabase-js`
- Create server-side and client-side Supabase helpers
- Set up proper secret handling (service role vs anon key)
- Test database connectivity

### **1.3 Project Structure Migration**
```
src/
├── app/                    # Next.js App Router
│   ├── (routes)/          # Route groups
│   ├── globals.css        # Tailwind styles
│   └── layout.tsx         # Root layout
├── components/             # Reusable components
├── lib/                   # Utilities & Supabase
├── types/                 # TypeScript definitions
└── hooks/                 # Custom hooks
```

---

## **Phase 2: Core Infrastructure Migration (Week 1-2)**

### **2.1 Database Layer Migration**
- **Migrate Supabase queries** from reference project
- **Create server-side data functions** for:
  - `getProducts()`, `getProductBySlug()`
  - `getPopularProducts()`, `getSiteContent()`
  - `getBlogPosts()`, `getCategories()`
- **Implement proper error handling** and loading states

### **2.2 Type System Migration**
- **Generate TypeScript types** from existing database schema
- **Migrate existing interfaces** (Product, BlogPost, etc.)
- **Create new types** for Next.js specific features
- **Ensure type safety** across server/client boundary

### **2.3 State Management Strategy**
- **Replace React Query** with Next.js built-in caching
- **Implement ISR (Incremental Static Regeneration)** for products
- **Use React Server Components** for static content
- **Client components** only where interactivity needed

---

## **Phase 3: Page Migration & SEO Implementation (Week 2-3)**

### **3.1 Homepage Migration (`/`)**
- **Migrate Index.tsx** to `app/page.tsx`
- **Implement `generateMetadata()`** using `website_content` table
- **Server-side data fetching** for hero, categories, featured products
- **JSON-LD structured data** for homepage
- **Image optimization** with Next.js Image component

### **3.2 Product Pages Migration**
- **Dynamic routes**: `app/tooted/[slug]/page.tsx`
- **Static generation** for all product slugs
- **SEO metadata** from product `seo_title`, `seo_description`
- **Product structured data** (Product + Offer schema)
- **Image galleries** and variant handling

### **3.3 Category Pages Migration**
- **Category routes**: `/riidest-kotid`, `/paberkotid`, etc.
- **Dynamic category generation** from database
- **Filtering and pagination** (if needed)
- **Category-specific SEO** and breadcrumbs

### **3.4 Blog System Migration**
- **Blog list**: `app/blogi/page.tsx`
- **Blog posts**: `app/blogi/[slug]/page.tsx`
- **SEO optimization** using blog post fields
- **Article structured data** implementation

---

## **Phase 4: Content Management Integration (Week 3)**

### **4.1 Website Content System**
- **Leverage `website_content` table** (192 rows) for dynamic content
- **Create content fetching utilities** for different page sections
- **Implement content caching** and revalidation
- **Admin interface integration** (if needed)

### **4.2 Featured Products System**
- **Use `popular_products` table** (4 rows) for homepage
- **Implement product selection** and ordering
- **Cache management** for featured products
- **Fallback strategies** if no featured products

### **4.3 SEO Metadata System**
- **Centralized SEO management** using `seo_metadata` table (13 rows)
- **Page-specific metadata** generation
- **Open Graph and Twitter** card implementation
- **Canonical URLs** and meta robots

---

## **Phase 5: Performance & SEO Optimization (Week 4)**

### **5.1 Rendering Strategy Implementation**
- **Static Generation (SSG)** for products, categories, blog posts
- **Incremental Static Regeneration (ISR)** for content updates
- **Server-side rendering (SSR)** for dynamic content
- **Edge runtime** for global performance

### **5.2 Image Optimization**
- **Next.js Image component** integration
- **Supabase Storage** optimization
- **Responsive images** with proper `sizes` attributes
- **WebP/AVIF** format support

### **5.3 SEO Implementation**
- **Meta tags** generation for all pages
- **Structured data** (JSON-LD) implementation
- **Sitemap generation** (`/sitemap.xml`)
- **Robots.txt** configuration
- **Open Graph** and social media optimization

---

## **Phase 6: Advanced Features & Polish (Week 4-5)**

### **6.1 Revalidation System**
- **Webhook integration** with Supabase
- **On-demand revalidation** for content updates
- **Cache tag management** for efficient updates
- **Background revalidation** strategies

### **6.2 Performance Monitoring**
- **Lighthouse** optimization (target: 90+ scores)
- **Core Web Vitals** monitoring
- **Bundle analysis** and optimization
- **Performance budgets** implementation

### **6.3 Accessibility & UX**
- **WCAG AA compliance** implementation
- **Keyboard navigation** improvements
- **Screen reader** optimization
- **Mobile responsiveness** enhancement

---

## **Phase 7: Testing & Deployment (Week 5)**

### **7.1 Testing Strategy**
- **Unit tests** for data functions
- **Integration tests** for page rendering
- **E2E tests** for critical user flows
- **Performance testing** and optimization

### **7.2 Deployment Preparation**
- **Vercel deployment** configuration
- **Environment variables** setup
- **Domain configuration** (leatex.ee)
- **SSL and security** implementation

### **7.3 Go-Live Checklist**
- **SEO validation** (Rich Results Test)
- **Performance verification** (Lighthouse)
- **Content accuracy** validation
- **User experience** testing

---

## **Migration Priorities & Dependencies**

### **Critical Path (Must Have)**
1. ✅ **Database connectivity** and data fetching
2. ✅ **Core page structure** and routing
3. ✅ **SEO metadata** implementation
4. ✅ **Product and blog** functionality

### **High Priority (Should Have)**
1. 🔶 **Content management** system integration
2. 🔶 **Image optimization** and performance
3. 🔶 **Structured data** implementation
4. 🔶 **Caching and revalidation**

### **Nice to Have (Future Iterations)**
1. 🔷 **Advanced admin features**
2. 🔷 **Analytics integration**
3. 🔷 **A/B testing** capabilities
4. 🔷 **Internationalization** support

---

## **Risk Mitigation & Contingencies**

### **Technical Risks**
- **Database schema changes** during migration
- **Performance degradation** from SSR/SSG complexity
- **SEO impact** during transition period

### **Mitigation Strategies**
- **Parallel development** (keep old site running)
- **Feature flags** for gradual rollout
- **Comprehensive testing** before go-live
- **Rollback plan** if issues arise

---

## **Success Metrics & Validation**

### **Technical Metrics**
- **Lighthouse scores**: Performance ≥90, SEO ≥90, Accessibility ≥90
- **Page load times**: <2 seconds for critical pages
- **Core Web Vitals**: All metrics in "Good" range

### **Business Metrics**
- **SEO rankings** maintained or improved
- **User engagement** metrics preserved
- **Conversion rates** maintained
- **Site performance** improved

---

## **Next Steps**

1. **Confirm migration approach** and timeline
2. **Set up development environment** and Next.js project
3. **Begin Phase 1** with project initialization
4. **Establish development workflow** and testing procedures

**Ready to proceed with Phase 1, or do you have questions about the migration plan?**
