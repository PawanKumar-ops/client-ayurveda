import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact Us – Customer Care & Store',
  description: 'Contact Yubhi Ayurveda by phone, WhatsApp or email for order help, product advice and returns. Visit our store at Pali Hill Road, Bandra West, Mumbai.',
  path: '/contact',
})

export default function ContactLayout({ children }: LayoutProps<'/contact'>) {
  return children
}
