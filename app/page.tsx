import HomeView from '@/components/HomeView'
import { pageMetadata, SITE_DESCRIPTION } from '@/lib/seo'

export const metadata = {
  ...pageMetadata({
    title: 'Yubhi Ayurveda – Natural Ayurvedic Skin, Hair & Wellness Products',
    description: SITE_DESCRIPTION,
    path: '/',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300232/ritualBanner.jpg'],
  }),
  // Bypass the "%s | Yubhi Ayurveda" template so the brand isn't repeated.
  title: { absolute: 'Yubhi Ayurveda – Natural Ayurvedic Skin, Hair & Wellness Products' },
}

export default function HomePage() {
  return <HomeView />
}
