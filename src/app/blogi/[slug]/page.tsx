import { permanentRedirect } from 'next/navigation'
import { hrefPath } from '@/lib/market'

/** Blog retired — knowledge base is the content hub. */
export default function BlogPostRedirect() {
  permanentRedirect(hrefPath('/teadmistebaas'))
}
