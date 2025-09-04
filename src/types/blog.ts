export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  read_time: string
  image_url: string
  created_at: string
  seo_title?: string
  seo_description?: string
  seo_keywords?: string
}

export interface FeaturedBlogPost {
  id: string
  title: string
  excerpt: string
  image_url: string
  read_time: string
  created_at: string
}

export interface BlogContent {
  header: string
  headerHighlight: string
  description: string
  ctaTitle: string
  ctaSubtitle: string
  ctaPhone: string
  ctaPhoneHours: string
  ctaButton: string
}
