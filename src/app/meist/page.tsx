import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import MeistClient from './MeistClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('about');
}

export default function MeistPage() {
  return <MeistClient />
}
