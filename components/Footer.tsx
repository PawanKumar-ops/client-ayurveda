'use client'

import { Icon } from '@iconify/react'

const PHONE = '8397082020'
const EMAIL = 'nishamalik@yubhiayurveda.com'

type FooterLink = { label: string; href: string; external?: boolean }

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'All Products', href: '/shop' },
      { label: 'Hair Care', href: '/shop/category/hair-care' },
      { label: 'Skin Care', href: '/shop/category/skin-care' },
      { label: 'Face & Body Wash', href: '/shop/category/face-wash' },
      { label: 'Sun Care', href: '/shop/category/sun-care' },
      { label: 'Facial Kits', href: '/shop/category/facial-kits' },
      { label: 'Wellness', href: '/shop/category/health-and-wellness' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Track Your Order', href: '/track' },
      { label: 'Cancel an Order', href: '/track' },
      { label: 'Checkout', href: '/checkout' },
      { label: 'Home', href: '/' },
    ],
  },
  {
    title: 'Reach Us',
    links: [
      { label: 'Call Us', href: `tel:+91${PHONE}` },
      { label: 'WhatsApp', href: `https://wa.me/91${PHONE}`, external: true },
      { label: 'Email Us', href: `mailto:${EMAIL}` },
      { label: 'Send a Message', href: '/contact' },
    ],
  },
]

const contacts = [
  { icon: 'solar:phone-linear', label: `+91 ${PHONE.slice(0, 5)} ${PHONE.slice(5)}`, href: `tel:+91${PHONE}` },
  { icon: 'solar:letter-linear', label: EMAIL, href: `mailto:${EMAIL}` },
]

export default function Footer() {
  return (
    <footer className="bg-footer text-cream">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-14 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* brand + contact */}
          <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
            <a
              href="/"
              aria-label="Yubhi Ayurveda home"
              className="group relative inline-flex rounded-[28px] bg-gradient-to-b from-cream-soft to-cream p-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] ring-1 ring-white/40 transition-transform duration-500 hover:-translate-y-1"
            >
              <img src="https://res.cloudinary.com/g4d4xft3/image/upload/v1796300230/logo.png" alt="Yubhi Ayurveda" className="h-28 w-auto md:h-32" />
            </a>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-cream/70">
              Simplified Ayurveda, advanced biochemistry. Thoughtful skin, hair and wellness rituals delivered across India.
            </p>
            <ul className="mt-6 flex flex-col gap-3 text-[14px]">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="group inline-flex items-center gap-3 text-cream/85 transition-colors hover:text-cream">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-cream/20 transition-colors group-hover:bg-cream group-hover:text-footer">
                      <Icon icon={c.icon} width="16" />
                    </span>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* links */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            {columns.map((col, i) => (
              <nav key={col.title} aria-label={col.title} className={i === 2 ? 'col-span-2 sm:col-span-1' : ''}>
                <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/55">{col.title}</h4>
                <ul className={`gap-3 ${i === 2 ? 'grid grid-cols-2 sm:flex sm:flex-col' : 'flex flex-col'}`}>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="text-[14px] text-cream/80 transition-colors hover:text-cream"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-cream/15 pt-6 text-center text-[12px] text-cream/50 md:flex-row">
          <span>© {new Date().getFullYear()} Yubhi Ayurveda. All rights reserved.</span>
          <span className="inline-flex items-center gap-2">
            <Icon icon="solar:shield-check-linear" width="15" /> Cash on Delivery available across India
          </span>
        </div>
      </div>
    </footer>
  )
}
