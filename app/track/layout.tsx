import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Track Your Order',
  description: 'Track your Yubhi Ayurveda order with your tracking ID and email or phone number. See live order status, estimated delivery and cancel eligible orders.',
  path: '/track',
})

export default function TrackLayout({ children }: LayoutProps<'/track'>) {
  return children
}
