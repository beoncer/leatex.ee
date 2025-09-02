import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import DrawstringBagsClient from './DrawstringBagsClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('drawstring-bags');
}

export default function DrawstringBagsPage() {
  return <DrawstringBagsClient />
}
