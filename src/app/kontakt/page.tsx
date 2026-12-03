import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getContactPageData } from '@/lib/pageData'
import ContactClient from './ContactClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('contact')
}

export default async function ContactPage() {
  const data = await getContactPageData()
  return <ContactClient initialData={data} />
}
