import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Checkout',
  description: 'Securely complete your Yubhi Ayurveda order with Cash on Delivery across India.',
  path: '/checkout',
  noindex: true,
})

export default function CheckoutLayout({ children }: LayoutProps<'/checkout'>) {
  return children
}
