import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getMeistPageData } from '@/lib/pageData'
import MeistClient from './MeistClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('about')
}

export default async function MeistPage() {
  const data = await getMeistPageData()
  return <MeistClient initialData={data} />
}
