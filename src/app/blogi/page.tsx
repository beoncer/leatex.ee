import { permanentRedirect } from 'next/navigation'
import { hrefPath } from '@/lib/market'

/** Blog retired — knowledge base is the content hub. */
export default function BlogIndexRedirect() {
  permanentRedirect(hrefPath('/teadmistebaas'))
}
