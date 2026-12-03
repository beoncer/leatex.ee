interface ImageOptimizationOptions {
  width?: number
  height?: number
  quality?: number
  format?: 'webp' | 'jpeg' | 'png' | 'avif'
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside'
}

interface OptimizedImage {
  src: string
  srcSet: string
  sizes: string
  alt: string
  width: number
  height: number
  format: string
}

export class ImageOptimizer {
  private baseUrl: string
  private defaultQuality: number = 80
  private defaultFormats: string[] = ['webp', 'jpeg']

  constructor(baseUrl: string = 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public') {
    this.baseUrl = baseUrl
  }

  /**
   * Generate optimized image URLs for different sizes and formats
   */
  generateResponsiveImage(
    imagePath: string,
    alt: string,
    options: ImageOptimizationOptions = {}
  ): OptimizedImage {
    const {
      width = 800,
      height = 600,
      quality = this.defaultQuality,
      format = 'webp',
      fit = 'cover'
    } = options

    // Generate different sizes for responsive images
    const sizes = [
      { width: 320, suffix: 'sm' },
      { width: 640, suffix: 'md' },
      { width: 1024, suffix: 'lg' },
      { width: 1280, suffix: 'xl' },
      { width: 1920, suffix: '2xl' }
    ]

    // Generate srcSet for different formats
    const srcSet = this.defaultFormats
      .map(format => {
        return sizes
          .map(size => {
            const url = this.generateImageUrl(imagePath, {
              width: size.width,
              height: Math.round((height * size.width) / width),
              quality,
              format: format as any,
              fit
            })
            return `${url} ${size.width}w`
          })
          .join(', ')
      })
      .join(', ')

    // Generate sizes attribute
    const sizesAttr = '(max-width: 640px) 320px, (max-width: 1024px) 640px, (max-width: 1280px) 1024px, (max-width: 1920px) 1280px, 1920px'

    return {
      src: this.generateImageUrl(imagePath, { width, height, quality, format, fit }),
      srcSet,
      sizes: sizesAttr,
      alt,
      width,
      height,
      format
    }
  }

  /**
   * Generate a single optimized image URL
   */
  generateImageUrl(imagePath: string, options: ImageOptimizationOptions = {}): string {
    const {
      width,
      height,
      quality = this.defaultQuality,
      format = 'webp',
      fit = 'cover'
    } = options

    // Clean the image path
    const cleanPath = imagePath.replace(/^products\//, '').replace(/^blog\//, '')
    
    // Build the URL with transformation parameters
    const params = new URLSearchParams()
    
    if (width) params.append('width', width.toString())
    if (height) params.append('height', height.toString())
    if (quality !== 80) params.append('quality', quality.toString())
    if (format !== 'webp') params.append('format', format)
    if (fit !== 'cover') params.append('fit', fit)

    const queryString = params.toString()
    const baseImageUrl = `${this.baseUrl}/${cleanPath}`
    
    return queryString ? `${baseImageUrl}?${queryString}` : baseImageUrl
  }

  /**
   * Generate multiple format URLs for the same image
   */
  generateFormatUrls(imagePath: string, options: ImageOptimizationOptions = {}): Record<string, string> {
    const formats = ['webp', 'jpeg', 'png', 'avif']
    const urls: Record<string, string> = {}

    formats.forEach(format => {
      urls[format] = this.generateImageUrl(imagePath, { ...options, format: format as any })
    })

    return urls
  }

  /**
   * Check if image format is supported by browser
   */
  static isWebPSupported(): boolean {
    if (typeof window === 'undefined') return false
    
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0
  }

  /**
   * Get the best format for the current browser
   */
  static getBestFormat(): string {
    if (typeof window === 'undefined') return 'webp'
    
    if (this.isWebPSupported()) return 'webp'
    return 'jpeg'
  }

  /**
   * Generate lazy loading attributes
   */
  static generateLazyAttributes(): Record<string, string> {
    return {
      loading: 'lazy',
      decoding: 'async'
    }
  }
}

// Export a default instance
export const imageOptimizer = new ImageOptimizer()

// Utility functions
export const optimizeImage = (imagePath: string, alt: string, options?: ImageOptimizationOptions) => {
  return imageOptimizer.generateResponsiveImage(imagePath, alt, options)
}

export const getImageUrl = (imagePath: string, options?: ImageOptimizationOptions) => {
  return imageOptimizer.generateImageUrl(imagePath, options)
}
