import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import TootedClient from './TootedClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('products');
}

export default function TootedPage() {
  return <TootedClient />
}
