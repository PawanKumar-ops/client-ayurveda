"use client"

import { useRef, useState } from 'react'
import { Icon } from '@iconify/react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
// import { bestSellers, perfumeMists, moodProducts } from '@/lib/products'
import { allProducts } from '@/lib/products'

const img = {
  // GALLERY
  gallery1:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/11.jpg',

  gallery2:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/23.jpg',

  gallery3:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300192/15.jpg',

  gallery4:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/13.jpg',

  gallery5:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/14.jpg',

  // CATEGORIES
  skinCare:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300231/skinCare.jpg',

  hairCare:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300227/hairCare.jpg',

  lipCare:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300229/lipCare.jpg',

  // OTHER BANNERS
  ritualBanner:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300232/ritualBanner.jpg',

  perfumeMistsBanner:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300230/perfumeMistsBanner.jpg',

  summerMists:
    'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300232/ritual-hands.png',
}

/* ---------------------------------- data ---------------------------------- */

const galleryImages = [
  img.gallery1,
  img.gallery2,
  img.gallery3,
  img.gallery4,
  img.gallery5,
]

const wellnessHighlights = [
  {
    name: 'Milk',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300229/ingredient-milk.jpg',
  },
  {
    name: 'Aloe Vera',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300228/ingredient-aloe-vera.jpg',
  },
  {
    name: 'Honey',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300230/ingredient-honey.jpg',
  },
]

const marqueeItems = ['Simplified Ayurveda.', 'Advanced Biochemistry.', 'Clinically Backed.']

const categories = [
  {
    name: 'HAIR CARE',
    img: img.hairCare,
    href: '/shop/category/hair-care',
  },
  {
    name: 'SKIN CARE',
    img: img.skinCare,
    href: '/shop/category/skin-care',
  },
  {
    name: 'LIP CARE',
    img: img.lipCare,
    href: '/shop?q=lip',
  },
]

const faqs = [
  {
    q: 'What makes Yubhi Ayurveda different?',
    a: 'Yubhi Ayurveda brings the timeless principles of Ayurveda into simple, thoughtful everyday rituals. Our approach focuses on natural ingredients, mindful routines, and care designed for modern living.',
  },

  {
    q: 'Are Yubhi products suitable for everyday use?',
    a: 'Our products are created with everyday rituals in mind, with a focus on gentle, thoughtful care. For specific skin, hair, or wellness concerns, we recommend checking the individual product details and ingredients.',
  },

  {
    q: 'What ingredients do you use?',
    a: 'We focus on thoughtfully selected botanical and naturally derived ingredients inspired by Ayurvedic traditions. Each product page provides more information about the ingredients and their intended use.',
  },

  {
    q: 'How do I choose the right Ayurvedic ritual?',
    a: 'Start with what your daily routine needs most — whether that is hair care, skin care, or everyday wellness. Explore our collections and product details to build a ritual that fits naturally into your lifestyle.',
  },

  {
    q: 'How should I use Yubhi products?',
    a: 'Every product is designed with a simple routine in mind. Follow the usage instructions provided on the individual product page and make it a consistent part of your daily ritual.',
  },

  {
    q: 'Where can I find information about shipping and returns?',
    a: 'You can find the latest information about delivery, shipping, and returns on our Shipping & Returns page. If you have any questions about an order, our team is here to help.',
  },
]

/* ------------------------------- primitives ------------------------------- */

function YellowButton({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full bg-green px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-green-dark ${className}`}
    >
      {children}
    </button>
  )
}

function Carousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => {
    ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.8), behavior: 'smooth' })
  }
  return (
    <div className="relative">
      <div ref={ref} className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2 md:gap-6">
        {children}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => scroll(-1)}
          aria-label="Previous"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-200 hover:bg-green hover:text-white hover:border-green hover:scale-105"
        >
          <Icon
            icon="solar:arrow-left-linear"
            width="20"
            height="20"
          />
        </button>

        <button
          onClick={() => scroll(1)}
          aria-label="Next"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-200 hover:bg-green hover:text-white hover:border-green hover:scale-105"
        >
          <Icon
            icon="solar:arrow-right-linear"
            width="20"
            height="20"
          />
        </button>
      </div>
    </div>
  )
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-cream px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">

        {/* Left */}
        <div className="flex flex-col gap-5 md:sticky md:top-28 md:self-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green">
            Frequently Asked
          </p>

          <h2 className="font-serif-display text-3xl font-light leading-tight text-ink md:text-[42px]">
            Frequently Asked
            <br />
            Questions
          </h2>

          <p className="max-w-md text-[14px] leading-relaxed text-ink/65">
            Everything you need to know about our rituals, ingredients, and orders.
            Still curious? Our team is always here to help.
          </p>

          <div>
            <a href="/contact"><YellowButton>Contact Us</YellowButton></a>
          </div>
        </div>

        {/* FAQ list */}
        <div className="flex flex-col">
          {faqs.map((f, i) => {
            const isOpen = open === i

            return (
              <div
                key={f.q}
                className="border-b border-green/15"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-[16px] font-medium leading-snug text-ink md:text-[18px]">
                    {f.q}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                      ? 'rotate-45 bg-green text-white'
                      : 'border border-green/20 bg-white text-green'
                      }`}
                  >
                    <Icon
                      icon="solar:add-linear"
                      width="18"
                      height="18"
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-[14px] leading-relaxed text-ink/65">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

/* ---------------------------------- app ----------------------------------- */

const isDerma = (t: string) => /oxygluta/i.test(t)
const isHandmade = (t: string) => /powder|fairness cream/i.test(t)

const dermaProducts = allProducts.filter((p) => isDerma(p.title))
const naturalProducts = allProducts.filter((p) => !isDerma(p.title) && !isHandmade(p.title))
const handmadeProducts = allProducts.filter((p) => !isDerma(p.title) && isHandmade(p.title))

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] ${light ? 'text-white/70' : 'text-green'}`}>
      <span className={`h-px w-8 ${light ? 'bg-white/40' : 'bg-green/40'}`} />
      {children}
    </p>
  )
}

function DermaSection() {
  const actives = ['Glutathione', 'Vitamin C', 'Retinol', 'Salicylic Acid', 'Collagen']
  return (
    <section className="px-3 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-[1400px] rounded-[24px] bg-green p-5 text-white md:p-10">
        <div className="mb-7 flex flex-col gap-5 md:mb-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-xl flex-col gap-3">
            <Eyebrow light>Derma Science · Oxygluta</Eyebrow>
            <h2 className="font-serif-display text-3xl font-light leading-tight md:text-[38px]">
              Clinical actives, <em className="text-white/75">gentle results.</em>
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {actives.map((a) => (
                <span key={a} className="rounded-full border border-white/20 px-3 py-1 text-[10px] tracking-[0.08em] text-white/80">
                  {a}
                </span>
              ))}
            </div>
          </div>
          <a href="/shop" className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-green transition-colors hover:bg-cream lg:self-auto">
            Shop Derma <Icon icon="solar:arrow-right-linear" width="15" height="15" />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {dermaProducts.slice(0, 4).map((p) => (
            <div key={p.id} className="rounded-2xl bg-white p-2.5 text-ink md:p-3">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function NaturalSection() {
  return (
    <section className="py-10 md:py-14">
      <div className="relative mx-3 overflow-hidden rounded-[28px] md:mx-6">
        <img src={img.ritualBanner} alt="Natural Ayurvedic ingredients" className="h-[440px] w-full object-cover md:h-[520px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-5 px-6 pt-14 text-center text-white md:pt-20">
          <Eyebrow light>Rooted in Nature</Eyebrow>
          <h2 className="font-serif-display text-4xl font-light leading-tight md:text-[56px]">
            Pure botanicals, <em>naturally</em> yours
          </h2>
          <p className="max-w-lg text-[14px] leading-relaxed text-white/80">
            Time-honoured Ayurvedic herbs blended into everyday rituals for hair, skin and inner wellness.
          </p>
        </div>
      </div>
      <div className="relative z-10 mx-auto -mt-44 max-w-[1300px] px-6 md:-mt-48 md:px-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {naturalProducts.slice(0, 4).map((p) => (
            <div key={p.id} className="rounded-2xl bg-white p-3 border border-[#e2e2e2ec] md:p-4">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a href="/shop" className="rounded-full border border-ink/25 px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors hover:border-green hover:bg-green hover:text-white">
            Shop Natural Range
          </a>
        </div>
      </div>
    </section>
  )
}

function HandmadeSection() {
  const steps = [
    { icon: 'solar:leaf-linear', t: 'Hand-picked herbs', d: 'Sourced fresh from trusted growers.' },
    { icon: 'solar:hand-heart-linear', t: 'Slow, small batches', d: 'Ground and blended by hand.' },
    { icon: 'solar:box-linear', t: 'Packed with care', d: 'Sealed fresh for every order.' },
  ]
  return (
    <section className="bg-cream px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-7 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Handmade · Small Batch</Eyebrow>
          <h2 className="font-serif-display text-4xl font-light leading-[1.05] md:text-[52px]">
            Made by hand,
            <br />
            <em className="text-green">the slow way.</em>
          </h2>
          <p className="max-w-md text-[14px] leading-relaxed text-ink/65">
            Traditional recipes prepared in small batches, the way Ayurveda intended — honest, fresh and full of care.
          </p>
          <ul className="flex flex-col divide-y divide-green/15 border-y border-green/15">
            {steps.map((s, i) => (
              <li key={s.t} className="flex items-center gap-5 py-4">
                <span className="font-serif-display text-sm italic text-ink/40">0{i + 1}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-green">
                  <Icon icon={s.icon} width="18" height="18" />
                </span>
                <div>
                  <p className="text-[14px] font-medium text-ink">{s.t}</p>
                  <p className="text-[12px] text-ink/55">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div>
            <a href="/shop"><YellowButton>Shop Handmade</YellowButton></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {handmadeProducts.slice(0, 4).map((p, i) => (
            <div key={p.id} className={i % 2 === 1 ? 'md:mt-14' : ''}>
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const ritualPicks = ['glow-oxygluta-anti-acne-kit', 'yubhi-ayurveda-kumkumadi-facial-kit', 'yubhi-ayurveda-pimple-care-kit']
    .map((slug) => allProducts.find((p) => p.slug === slug))
    .filter((p): p is (typeof allProducts)[number] => Boolean(p))
  const [moodTab, setMoodTab] = useState<'SIGNATURE KITS' | 'HANDMADE'>('SIGNATURE KITS')


  return (
    <div className="min-h-screen bg-white text-ink">
      {/* header and announcement bar */}
      <Header />

      {/* hero */}
      <section className="relative w-full overflow-hidden bg-cream">
        <img
          src="https://res.cloudinary.com/g4d4xft3/image/upload/v1796300228/hero-banner.png"
          alt="Yubhi Ayurveda — Glow Oxygluta and Yubhi Ayurveda products"
          className="block h-[420px] w-full object-cover object-center md:h-[500px] lg:h-[560px]"
        />
      </section>

      {/* best sellers */}
      <section className="mx-auto max-w-[1500px] px-4 py-12 md:px-8 md:py-14">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <h2 className="font-serif-display text-3xl font-light md:text-[40px]">Shop Best-Sellers</h2>
          <a
            href="/shop"
            className="rounded-full border border-ink/25 px-6 py-2 text-[11px] font-medium uppercase tracking-[0.15em] hover:bg-green hover:text-white hover:border-green"
          >
            View All
          </a>
        </div>
        <Carousel>
          {allProducts.slice(0, 15).map((p) => (
            <div
              key={p.title}
              className="w-[70%] shrink-0 sm:w-[45%] md:w-[30%] lg:w-[23%]"
            >
              <ProductCard p={p} />
            </div>
          ))}
        </Carousel>
      </section>

      {/* find your ayurvedic ritual */}
      <section className="grid grid-cols-1 items-stretch md:grid-cols-2">
        <div className="min-h-[320px]">
          <img
            src={img.ritualBanner}
            alt="Scent sleeve charm"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-5 bg-cream px-6 py-14 md:px-16">
          <h2 className="font-serif-display text-3xl font-light md:text-[38px]">Find Your Ayurvedic Ritual</h2>
          <p className="max-w-md text-[14px] leading-relaxed text-ink/70">
            From hair care and skin nourishment to everyday wellness, discover
            thoughtfully crafted Ayurvedic essentials made to fit into your daily
            routine.
          </p>
          <div>
            <a href="/shop"><YellowButton>Shop All Products</YellowButton></a>
          </div>
        </div>
      </section>

      {/* shop the look gallery */}
      {/* collections: derma, natural, handmade */}
      <DermaSection />
      <NaturalSection />
      <HandmadeSection />

      <section className="px-2 py-4 md:px-4 md:py-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar md:gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group relative aspect-[3/4] w-[45%] shrink-0 overflow-hidden rounded-xl sm:w-[30%] md:w-[19%]"
            >
              <img src={img} alt={`Yubhi Ayurveda lifestyle ritual ${i + 1}`} className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-end justify-center bg-black/0 p-3 transition-colors group-hover:bg-black/20">
                <span className="translate-y-2 rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  Shop the look
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* fresh & gentle ingredients */}
      <section className="bg-cream px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col gap-5">
            <h2 className="font-serif-display text-3xl font-light leading-tight md:text-[42px]">
              Fresh &amp; Gentle
              <br />
              Ingredients
            </h2>
            <p className="max-w-md text-[14px] leading-relaxed text-ink/70">
              Lightweight, non-drying formula, made with naturally derived ingredients, perfect for everyday use.
            </p>
            <div>
              <a
                href="/shop"
                className="inline-flex items-center justify-center rounded-full bg-green px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-green-dark"
              >
                Explore Natural Care
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {wellnessHighlights.map((item) => (
              <figure key={item.name} className="flex flex-col items-center gap-4">
                <div className="w-full overflow-hidden rounded-2xl bg-white">
                  <img src={item.img} alt={item.name} className="aspect-[3/4] w-full object-cover" />
                </div>
                <figcaption className="font-serif-display text-lg italic text-ink">{item.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* perfume mists feature */}
      <section className="grid grid-cols-1 items-stretch md:grid-cols-2">
        <div className="min-h-[360px]">
          <img
            src={img.perfumeMistsBanner}
            alt="Perfume mists"
            className="h-full w-full max-h-[900px] object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-6 px-6 py-14 md:px-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/60">Shop The Perfume Mists</p>
          <div className="grid grid-cols-2 gap-5">
            {allProducts.slice(0, 2).map((p) => (
              <ProductCard key={p.title} p={{ ...p, newBadge: true, freeGift: true }} />
            ))}
          </div>
        </div>
      </section>

      {/* ayurvedic philosophy */}
      <section className="border-y border-ink/10 bg-cream px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">
            Our Approach
          </p>

          <h2 className="font-serif-display text-3xl font-light leading-tight md:text-[42px]">
            Rooted in Ayurveda.
            <br />
            Made for Everyday Rituals.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[14px] leading-relaxed text-ink/65">
            We bring traditional Ayurvedic principles into simple, thoughtful
            everyday care — with a focus on natural ingredients, mindful routines,
            and products designed for modern living.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center gap-3">
              <Icon
                icon="solar:leaf-linear"
                width="30"
                height="30"
                className="text-green"
              />
              <h3 className="font-serif-display text-lg">
                Inspired by Nature
              </h3>
              <p className="max-w-xs text-[12px] leading-relaxed text-ink/55">
                Thoughtfully selected botanical ingredients inspired by traditional
                wellness practices.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <Icon
                icon="solar:heart-pulse-linear"
                width="30"
                height="30"
                className="text-green"
              />
              <h3 className="font-serif-display text-lg">
                Mindful Formulation
              </h3>
              <p className="max-w-xs text-[12px] leading-relaxed text-ink/55">
                Created with a simple approach to everyday personal care and
                wellness.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <Icon
                icon="solar:sun-2-linear"
                width="30"
                height="30"
                className="text-green"
              />
              <h3 className="font-serif-display text-lg">
                Everyday Rituals
              </h3>
              <p className="max-w-xs text-[12px] leading-relaxed text-ink/55">
                Easy-to-use essentials that fit naturally into your daily routine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* mist for every mood */}
      <section className="px-4 py-14 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif-display text-3xl font-light md:text-[40px]">Rituals for every routine</h2>
              <p className="mt-2 text-[14px] text-ink/60">Complete kits from Glow Oxygluta and Yubhi Ayurveda, plus our small-batch handmade care.</p>
            </div>
            <div className="flex gap-6">
              {(['SIGNATURE KITS', 'HANDMADE'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setMoodTab(t)}
                  className={`pb-1 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${moodTab === t ? 'border-b-2 border-ink text-ink' : 'text-ink/40'
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
            <a href="/shop?q=kit" className="group relative overflow-hidden rounded-2xl md:row-span-1">
              <img
                src={img.summerMists}
                alt="Ayurvedic self-care ritual with fresh herbs and petals"
                className="h-full sm:min-h-[517px] min-h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                Discover your ritual
              </span>
            </a>
            {ritualPicks.map((p) => (
              <ProductCard key={p.title} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* marquee strip */}
      <section className="overflow-hidden border-y border-green/20 bg-green py-4 text-white">
        <div className="flex w-max animate-marquee-slow whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center">
              {[...Array(6)].flatMap(() => marqueeItems).map((m, i) => (
                <span
                  key={i}
                  className="mx-6 flex items-center gap-6 font-serif-display text-lg italic text-white md:text-2xl"
                >
                  {m}
                  <span className="text-white/40">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* categories */}
      <section className="grid grid-cols-1 md:grid-cols-3">
        {categories.map((c) => (
          <a key={c.name} href={c.href} className="group relative block overflow-hidden">
            <img
              src={c.img}
              alt={`Shop Ayurvedic ${c.name.toLowerCase()} products`}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-6 left-6 text-[13px] font-semibold uppercase tracking-[0.18em] text-white drop-shadow">
              {c.name}
            </span>
          </a>
        ))}
      </section>

      {/* quote + press */}
      {/* brand philosophy */}
      <section className="bg-cream px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">
            The Yubhi Philosophy
          </p>

          <blockquote className="font-serif-display text-2xl font-light leading-snug md:text-[34px]">
            &ldquo;Rooted in the timeless wisdom of Ayurveda, we bring
            thoughtful rituals and nature-inspired care into everyday life.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* frequently asked questions */}
      <FAQ />

      {/* footer */}
      <Footer />
    </div>
  )
}
