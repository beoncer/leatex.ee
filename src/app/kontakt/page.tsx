import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import ContactClient from './ContactClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('contact');
}

export default function ContactPage() {
  return <ContactClient />
}
