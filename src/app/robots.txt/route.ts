export async function GET() {
  const isProduction = process.env.NODE_ENV === 'production'
  const currentDate = new Date().toISOString()
  
  const robotsTxt = `User-agent: *
Allow: /

# Sitemap
Sitemap: https://www.leatex.ee/sitemap.xml

# Crawl-delay for respectful crawling
Crawl-delay: 1

# Disallow admin areas
Disallow: /admin/
Disallow: /api/

# Allow all product and content areas
Allow: /tooted/
Allow: /riidest-kotid/
Allow: /paberkotid/
Allow: /nooriga-kotid/
Allow: /sussikotid/
Allow: /blogi/
Allow: /meist/
Allow: /kontakt/
Allow: /portfoolio/

# Development environment restrictions
${!isProduction ? `
# Development environment - restrict crawling
Disallow: /
` : ''}

# Generated on: ${currentDate}
# Last updated: ${currentDate}`

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400', // Cache for 24 hours
    },
  })
}
