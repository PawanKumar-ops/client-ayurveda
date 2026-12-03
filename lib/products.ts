
export type Product = {
  id: string
  slug: string
  title: string
  desc: string
  price: string
  old?: string
  off?: string
  img: string
  images?: string[]
  category: string
  reviewCount?: number
  freeGift?: boolean
  newBadge?: boolean
  featured?: boolean
  size?: string
  /** Purchasable options; the first one is the default and should match `price`. */
  variants?: { label: string; note?: string; price: string }[]
  description?: string
  benefits?: string[]
  ingredients?: string[]
  howToUse?: string
  faqs?: { q: string; a: string }[]
}

export type ShopProduct = Product

export const allProducts: ShopProduct[] = [
  {
    id: 'prod-001',
    slug: 'glow-oxygluta-hair-nourishing-cream',
    title: 'Glow Oxygluta Hair Nourishing Cream',
    desc: 'Hair nourishing cream with botanical ingredients and keratin',
    price: '₹900',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300010/1.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300010/1.jpg'],
    category: 'Hair Care',
    size: '100 g',
  },
  {
    id: 'prod-002',
    slug: 'glow-oxygluta-anti-acne-kit',
    title: 'Glow Oxygluta Anti-Acne Kit',
    desc: 'Complete skincare kit for acne-prone skin',
    price: '₹6,096',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300189/2.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300189/2.jpg'],
    category: 'Skin Care',
    size: 'Kit',
  },
  {
    id: 'prod-004',
    slug: 'glow-oxygluta-rice-water-facewash',
    title: 'Glow Oxygluta Rice Water Facewash',
    desc: 'Rice water facewash with niacinamide, vitamin E and glycerin',
    price: '₹525',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/5.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/5.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300199/39.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300201/40.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300201/42.jpg'],
    category: 'Skin Care',
    size: '100 ml',
  },
  {
    id: 'prod-005',
    slug: 'glow-oxygluta-tinted-sunscreen',
    title: 'Glow Oxygluta Tinted Sunscreen',
    desc: 'Tinted sunscreen with SPF 50++, niacinamide and hyaluronic acid for a dewy, even-looking finish.',
    price: '₹650',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300197/6.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300197/6.jpg'],
    category: 'Skin Care',
    size: '50 ml',
  },
  {
    id: 'prod-007',
    slug: 'glow-oxygluta-hair-vitalize-serum',
    title: 'Glow Oxygluta Hair Vitalize Serum',
    desc: 'Professional hair serum formulated with Procapil, Redensyl and Anagain to support a healthy-looking hair care routine.',
    price: '₹1,399',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/8.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/8.jpg'],
    category: 'Hair Care',
    size: '50 ml',
  },
  {
    id: 'prod-008',
    slug: 'glow-oxygluta-retinol-facewash',
    title: 'Glow Oxygluta Retinol Facewash',
    desc: 'Face wash formulated with collagen peptides, hyaluronic acid, niacinamide and retinol. Designed for a skincare routine focused on skin texture and the appearance of fine lines.',
    price: '₹525',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/9.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/9.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300197/35.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300198/37.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300199/38.jpg'],
    category: 'Skin Care',
    size: '100 ml',
  },
  {
    id: 'prod-009',
    slug: 'glow-oxygluta-anti-acne-gel',
    title: 'Glow Oxygluta Anti Acne Gel',
    desc: 'Acne-prone skin gel featuring salicylic acid, niacinamide and azelaic acid.',
    price: '₹499',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/10.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/10.jpg'],
    category: 'Skin Care',
    size: '30 g',
  },
  {
    id: 'prod-010',
    slug: 'glow-oxygluta-glutathione-facial-kit',
    title: 'Glow Oxygluta Glutathione Facial Kit',
    desc: 'Glutathione facial kit with multiple skincare products for a complete facial routine.',
    price: '₹2,700',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/11.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/11.jpg'],
    category: 'Facial Kits',
    size: '100 g Economy Pack',
  },
  {
    id: 'prod-011',
    slug: 'glow-oxygluta-honey-malai-face-wash',
    title: 'Glow Oxygluta Honey & Malai Face Wash',
    desc: 'Honey and malai face wash designed for normal to dry skin, with a gentle daily cleansing routine in mind.',
    price: '₹499',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/12.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300190/12.jpg'],
    category: 'Skin Care',
    size: '100 ml',
  },
  {
    id: 'prod-012',
    slug: 'glow-oxygluta-hair-mask',
    title: 'Glow Oxygluta Hair Mask',
    desc: 'Nourishing hair mask formulated with biotin, almond oil and aloe vera extract for hair conditioning.',
    price: '₹899',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/13.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/13.jpg'],
    category: 'Hair Care',
    size: '200 ml',
  },
  {
    id: 'prod-013',
    slug: 'glow-oxygluta-rice-water-combo-kit',
    title: 'Glow Oxygluta Rice Water Combo Kit',
    desc: 'Rice water skincare combo featuring face wash, face cream, face serum and a facial sheet mask.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/14.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300191/14.jpg'],
    category: 'Skincare Kits',
    size: 'Combo Kit',
  },
  {
    id: 'prod-014',
    slug: 'glow-oxygluta-2-percent-salicylic-acid-face-serum',
    title: 'Glow Oxygluta 2% Salicylic Acid Face Serum',
    desc: 'Face serum with 2% salicylic acid, pro-vitamin B5, witch hazel extract and hyaluronic acid for acne-prone skin.',
    price: '₹750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300192/15.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300192/15.jpg'],
    category: 'Skin Care',
    size: '30 ml',
  },
  {
    id: 'prod-015',
    slug: 'glow-oxygluta-aqua-boost-water-gel',
    title: 'Glow Oxygluta Aqua Boost Water Gel',
    desc: 'Lightweight water gel formulated with Aquaxyl, ceramide, Pentavitin and hyaluronic acid to hydrate skin and support its moisture barrier.',
    price: '₹1,350',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/16.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/16.jpg'],
    category: 'Skin Care',
    size: 'Check product packaging',
  },
  {
    id: 'prod-016',
    slug: 'glow-oxygluta-rosemary-water',
    title: 'Glow Oxygluta Rosemary Water',
    desc: 'Leave-in rosemary water spray for the scalp and hair, featuring biotin, panthenol and wheat protein for everyday hair care.',
    price: '₹499',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/17.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/17.jpg'],
    category: 'Hair Care',
    size: '100 ml',
    howToUse: 'Shake well, unlock the pump, mist lightly onto the scalp and hair, then gently massage and style as desired. No rinsing required.',
  },
  {
    id: 'prod-017',
    slug: 'glow-oxygluta-glutathione-vitamin-c-face-serum',
    title: 'Glow Oxygluta Glutathione Vitamin C Face Serum',
    desc: 'Face serum featuring 2% glutathione, 10% vitamin C, niacinamide and hyaluronic acid for a skincare routine focused on radiance and an even-looking complexion.',
    price: '₹1,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300192/18.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300192/18.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/20.jpg'],
    category: 'Skin Care',
    size: '30 ml',
  },
  {
    id: 'prod-018',
    slug: 'glow-oxygluta-anti-aging-combo-kit',
    title: 'Glow Oxygluta Anti-Aging Combo Kit',
    desc: 'A multi-product skincare set featuring marine collagen powder, collagen peptide face serum, Botox cream and a collagen peptide facial sheet mask.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/19.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/19.jpg'],
    category: 'Skincare Kits',
    size: 'Combo Kit',
  },


  {
    id: 'prod-019',
    slug: 'glow-oxygluta-hair-growth-tablets',
    title: 'Glow Oxygluta Hair Growth Tablets',
    desc: 'Effervescent tablets formulated with biotin, amino acids, vitamins, minerals and natural extracts for hair, skin and nail care.',
    price: '₹880',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/21.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/21.jpg'],
    category: 'Hair Care',
    size: '15 Tablets',
  },
  {
    id: 'prod-020',
    slug: 'glow-oxygluta-vitamin-c-20-face-serum',
    title: 'Glow Oxygluta Vitamin C 20% Face Serum',
    desc: 'Professional facial serum featuring 20% vitamin C, hyaluronic acid and vitamin E for a skincare routine focused on radiance and hydration.',
    price: '₹950',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/22.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300193/22.jpg'],
    category: 'Skin Care',
    size: '30 ml',
  },
  {
    id: 'prod-021',
    slug: 'glow-oxygluta-anti-hairfall-hair-growth-kit',
    title: 'Glow Oxygluta Anti-Hairfall & Hair Growth Kit',
    desc: 'A multi-product hair care kit featuring hair serum, hair growth tablets, hair nourishing cream, bioferment complex shampoo and conditioner.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/23.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/23.jpg'],
    category: 'Hair Care Kits',
    size: 'Combo Kit',
  },
  {
    id: 'prod-022',
    slug: 'glow-oxygluta-milky-sunscreen-spf-50',
    title: 'Glow Oxygluta Milky Sunscreen SPF 50',
    desc: 'Ultra-light sunscreen featuring glutathione, tranexamic acid, ceramide and Clair Blanche-III, designed for broad-spectrum sun protection and hydrated-looking skin.',
    price: '₹900',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/24.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300194/24.jpg'],
    category: 'Sun Care',
    size: '50 ml',
  },
  {
    id: 'prod-023',
    slug: 'glow-oxygluta-pigmentation-combo-kit',
    title: 'Glow Oxygluta Pigmentation Combo Kit',
    desc: 'A comprehensive skincare kit featuring effervescent tablets, advanced cream, advanced serum, glutathione vitamin C sheet mask, milky sunscreen and foaming facewash.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300195/25.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300195/25.jpg'],
    category: 'Skincare Kits',
    size: 'Combo Kit',
  },


  {
    id: 'prod-024',
    slug: 'glow-oxygluta-tinted-sunscreen-spf-50',
    title: 'Glow Oxygluta Tinted Sunscreen SPF 50+++',
    desc: 'Dewy-look tinted sunscreen with niacinamide and hyaluronic acid. Lightweight, non-greasy formula with a natural tint and no-white-cast finish.',
    price: '₹650',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300195/26.jpg',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300195/26.jpg'],
    category: 'Sun Care',
    size: '50 ml',
  },
  {
    id: 'prod-025',
    slug: 'glow-oxygluta-sunscreen-spray',
    title: 'Glow Oxygluta Sunscreen Spray',
    desc: 'Convenient spray sunscreen formulated with UV filters and vitamin E. Shake well before use and follow the directions and warnings on the product label.',
    price: '₹950',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/27.png',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/27.png'],
    category: 'Sun Care',
    size: 'Check product label',
  },
  {
    id: 'prod-026',
    slug: 'glow-oxygluta-glutathione-soap',
    title: 'Glow Oxygluta Glutathione Soap',
    desc: 'Skin-cleansing soap formulated with glutathione, almond oil, cocoa butter and aloe vera.',
    price: '₹399',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/29.png',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/29.png'],
    category: 'Body Care',
    size: '75 g',
  },
  {
    id: 'prod-027',
    slug: 'glow-oxygluta-collagen-face-serum',
    title: 'Glow Oxygluta Collagen Face Serum',
    desc: 'Collagen face serum formulated with Cica Exosomes, peptides and hyaluronic acid. Designed to support skin hydration, improve the appearance of skin texture and promote a radiant-looking complexion.',
    price: '₹1,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/30.png',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/30.png', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300196/31.jpg'],
    category: 'Skin Care',
    size: '50 ml',
  },



  {
    id: 'prod-030',
    slug: 'glow-oxygluta-anti-acne-facewash',
    title: 'Glow Oxygluta Anti Acne Facewash',
    desc: 'Face wash formulated with Acne Buster, salicylic acid, glycolic acid and vitamin E. Designed for acne-prone skin to cleanse pores and remove excess oil.',
    price: '₹499',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/33.png',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300200/33.png', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300196/34.jpg'],
    category: 'Face Wash',
    size: '100 ml',
  },



  {
    id: 'prod-035',
    slug: 'day-fairness-cream',
    title: 'Day Fairness Cream',
    desc: 'Day cream formulated with kojic acid, arbutin, vitamin C, aloe vera, glycerin, vitamin E, green tea extract, licorice extract, mulberry extract, Indian kino and sandalwood. Designed for skin pigmentation and the appearance of dark spots.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300202/41.png',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300202/41.png'],
    category: 'Face Cream',
  },
  {
    id: 'prod-037',
    slug: 'day-fairness-magic-night-cream-combo',
    title: 'Day Fairness Cream + Magic Night Cream Combo',
    desc: 'Complete day and night skincare combo for pigmentation and dark spots. The Day Fairness Cream contains kojic acid, arbutin, vitamin C, aloe vera and botanical extracts. The Magic Night Cream contains aloe vera, coconut oil, shea butter, green tea extract, rosehip oil and lavender oil.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/44.png',
    images: ['https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/44.png'],
    category: 'Face Cream Combo',
  },
  {
    id: 'prod-039',
    slug: 'yubhi-ayurveda-romashuddhi-powder',
    title: 'Yubhi Ayurveda Romashuddhi Powder',
    desc: 'Handcrafted Ayurvedic Romashuddhi Powder by Dr. Nisha Thakran. A traditional skincare product from Yubhi Ayurveda. Refer to the product packaging or consult the manufacturer for ingredients, directions for use and suitability.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/43.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/43.png'
    ],
    category: 'Ayurvedic Skin Care',
  },
  {
    id: 'prod-040',
    slug: 'yubhi-ayurveda-crown-silk-pro-advance-collagen-hair-mask',
    title: 'Yubhi Ayurveda Crown Silk Pro Advance Collagen Hair Mask',
    desc: 'Yubhi Ayurveda Crown Silk Pro Advance Collagen Hair Mask, featuring an Italian-inspired formulation. Designed as a hair care treatment. Refer to the product packaging for complete ingredients and directions for use.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300206/66.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300206/66.png', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300202/47.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300202/45.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/48.jpg'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-040',
    slug: 'yubhi-ayurveda-detox-plus-herbal-powder',
    title: 'Yubhi Ayurveda Detox Plus Herbal Powder',
    desc: 'Yubhi Ayurveda Detox Plus is a handmade herbal powder marketed to support digestion and bowel regularity. Formulated with traditional herbal ingredients, including ajwain, amla, gulab phool, licorice and fennel. Manufactured by Dr. Nisha Thakran. Use only as directed by a qualified healthcare professional.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300206/64.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300206/64.png', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/53.jpg'
    ],
    category: 'Ayurvedic Wellness',
  },
  {
    id: 'prod-041',
    slug: 'yubhi-ayurveda-crown-silk-collagen-shampoo',
    title: 'Yubhi Ayurveda Crown Silk Collagen Shampoo',
    desc: 'Yubhi Ayurveda Crown Silk Pro Advance Collagen Sulphate-Free Shampoo is designed to gently cleanse the scalp while helping maintain hair softness, smoothness and shine. Enriched with glycerine and Centella Asiatica extract, this 200 ml shampoo is suitable for hair-care routines, including color-treated and chemically treated hair. Formulated in Italy.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300205/62.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300205/62.png', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/50.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300203/51.jpg', 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300204/60.jpg'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-042',
    slug: 'yubhi-ayurveda-alkaline-mineral-drops',
    title: 'Yubhi Ayurveda Alkaline Mineral Drops',
    desc: 'Yubhi Ayurveda Alkaline Mineral Drops is a 30 ml plant-based mineral and antioxidant concentrate containing botanical extracts from barley, green tea, noni, pumpkin seed, grape, cucumber, apricot, alfalfa and dandelion. Enriched with calcium, magnesium and vitamins A, B1, B6 and C, this dietary supplement is marketed to support daily hydration and wellness.',
    price: '₹1999',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300207/55.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300207/55.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-043',
    slug: 'yubhi-ayurveda-crown-silk-collagen-hair-serum',
    title: 'Yubhi Ayurveda Crown Silk Collagen Hair Serum',
    desc: 'Yubhi Ayurveda Crown Silk Pro Advance Collagen Hair Serum is designed to give hair a smooth, glossy and silky finish. Enriched with Vitamin E, coconut oil, macadamia oil and sunflower seed oil, this nourishing serum helps condition hair, improve softness and enhance shine. Its lightweight formula can be applied to damp hair from mid-lengths to ends for a sleek, salon-inspired finish.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796308576/68t.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796308576/68t.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-044',
    slug: 'yubhi-ayurveda-3-in-1-golden-shampoo',
    title: 'Yubhi Ayurveda 3-in-1 Golden Shampoo',
    desc: 'Yubhi Ayurveda 3-in-1 Golden Shampoo is a complete hair-care solution formulated to cleanse, smooth and enhance hair shine. Enriched with keratin, argan oil, biotin and Ayurvedic herbs including amla, reetha, shikakai and bhringraj, it helps manage frizz, improve hair texture and care for dull, damaged-looking hair. Suitable for all hair types, this 500 ml shampoo is designed for regular hair-care routines.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300207/67.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300207/67.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-045',
    slug: 'glow-oxyglut-effervescent-tablets',
    title: 'Glow Oxygluta Effervescent Tablets 1000 MG',
    desc: 'Glow Oxygluta Effervescent Tablets are formulated with Glutathione 600mg, N-Acetylcysteine (NAC) 400mg and Vitamin C 500mg. This combination is designed to support skin clarity and enhance natural radiance. The product comes in an easy-to-use effervescent tablet format with 15 tablets per tube.',
    price: '₹2,530',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796308407/68.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796308407/68.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-046',
    slug: 'glow-oxyglut-glutathione-capsules',
    title: 'Glow Oxygluta Glutathione Capsules 600 MG',
    desc: 'Glow Oxygluta Glutathione Capsules are formulated with Reduced L-Glutathione 600mg, Vitamin C 500mg, Grape Seed, Alpha Lipoic Acid (ALA) and Vitamin E. This combination is designed to support skin health, improve skin clarity and enhance natural radiance. The pack contains 30 Glutathione capsules and 30 Vitamin C tablets in two separate bottles for morning and evening use.',
    price: '₹1,890',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300208/69.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300208/69.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-047',
    slug: 'glow-oxyglut-glutathione-soap',
    title: 'Glow Oxygluta Glutathione Soap',
    desc: 'Glow Oxygluta Glutathione Soap is formulated with Glutathione, Cocoa Butter, Aloe Vera, Olive Oil and Almond Oil. This nourishing combination is designed to support skin care, improve skin clarity and enhance natural radiance. Its paraben-free and sulphate-free formulation helps cleanse and care for the skin.',
    price: '₹399',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300208/70.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300208/70.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-048',
    slug: 'glow-oxyglut-glutathione-body-wash',
    title: 'Glow Oxygluta Glutathione Body Wash',
    desc: 'Glow Oxygluta Glutathione Body Wash is formulated with Glutathione, Hyaluronic Acid and Tea Tree Oil. This combination is designed to cleanse, nourish and care for the skin while supporting a healthy-looking glow. Its paraben-free and sulphate-free formulation is suitable for all skin types.',
    price: '₹499',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300208/71.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300208/71.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-049',
    slug: 'glow-oxygluta-glutathione-facewash',
    title: 'Glow Oxygluta Glutathione Facewash',
    desc: 'Glow Oxygluta Glutathione Facewash is formulated with L-Glutathione, Collagen, Vitamin C and Vitamin E to support skin elasticity and overall skin health. Its nourishing formula helps care for the skin while maintaining a fresh and healthy appearance. Paraben-free and sulfate-free, this 100ml facewash is suitable for all skin types.',
    price: '₹899',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300209/72.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300209/72.png'
    ],
    category: 'Skin Care',
  },
  {
    id: 'prod-050',
    slug: 'glow-oxygluta-haldi-chandan-face-wash',
    title: 'Glow Oxygluta Haldi Chandan Face Wash',
    desc: 'Glow Oxygluta Haldi Chandan Face Wash is enriched with Haldi (Turmeric) and Chandan (Sandalwood) extracts. This formulation is designed to cleanse the skin, help reduce the appearance of blemishes and support an even-looking complexion. Its paraben-free and sulphate-free formula is suitable for all skin types. Comes in a 100ml tube.',
    price: '₹449',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300209/73.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300209/73.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-051',
    slug: 'glow-oxygluta-vitamin-c-face-serum',
    title: 'Glow Oxygluta Vitamin C Face Serum',
    desc: 'Glow Oxygluta Vitamin C Face Serum is a professional facial serum formulated with 20% Vitamin C, Hyaluronic Acid and Vitamin E. This combination is designed to support skin brightening, improve skin texture and promote firmer, healthier-looking skin. Its paraben-free and sulphate-free formulation is suitable for all skin types. Comes in a 30ml dropper bottle.',
    price: '₹950',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/74.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/74.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-052',
    slug: 'glow-oxygluta-tranexamic-acid-face-serum',
    title: 'Glow Oxygluta Tranexamic Acid Face Serum',
    desc: 'Glow Oxygluta Tranexamic Acid Face Serum is formulated with Tranexamic Acid 3%, Glutathione 1%, Salicylic Acid 1% and Mandelic Acid 0.5%. This advanced skincare formulation is designed to support skin brightening, improve uneven skin tone and reduce the appearance of dark spots. Its paraben-free and sulphate-free formula is suitable for all skin types. Comes in a 30ml dropper bottle.',
    price: '₹1,395',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300209/75.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300209/75.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-053',
    slug: 'glow-oxygluta-rice-water-face-serum',
    title: 'Glow Oxygluta Rice Water Face Serum',
    desc: 'Glow Oxygluta Rice Water Face Serum is formulated with Rice Water, Ceramide, Niacinamide and Vitamin E. This nourishing skincare formula is designed to support smooth, hydrated and healthy-looking skin while helping reduce the appearance of fine lines and wrinkles. Its paraben-free and sulphate-free formulation is suitable for regular skincare use. Comes in a 30ml dropper bottle.',
    price: '₹875',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/76.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/76.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-054',
    slug: 'tranexamic-acid-advanced-face-cream',
    title: 'Tranexamic Acid Advanced Face Cream',
    desc: 'Tranexamic Acid Advanced Face Cream is formulated with L-Glutathione 2%, Tranexamic Acid 1%, Kojic Acid 1% and Vitamin C. This advanced skincare formula is designed to support skin brightening, improve the appearance of hyperpigmentation, dark circles and age spots while promoting a healthy-looking glow. Comes in a 50g jar.',
    price: '₹1,395',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/77.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/77.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-055',
    slug: 'moisturizing-cream-marula-oil',
    title: 'Moisturizing Cream with Marula Oil',
    desc: 'Moisturizing Cream is formulated with Marula Oil and Hydagen Aquaporine to provide long-lasting hydration for up to 48 hours. Marula Oil helps nourish, moisturize and improve skin softness. Suitable for dry, damaged and normal skin types. Comes in a 200ml jar.',
    price: '₹599',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/78.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300210/78.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-056',
    slug: 'glutathione-brightening-face-cream',
    title: 'Glutathione Brightening Face Cream',
    desc: 'Glutathione Face Cream is formulated with Glutathione 2%, Alpha Arbutin, Niacinamide, Hyaluronic Acid, Kojic Acid and Vitamins A, C and E. This advanced skincare formula is designed to support skin brightening, improve the appearance of hyperpigmentation and promote healthy-looking skin. Its paraben-free and sulphate-free formulation is suitable for all skin types. Comes in a 50g jar.',
    price: '₹1,395',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/79.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/79.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-057',
    slug: 'rice-water-ceramide-face-cream',
    title: 'Rice Water Face Cream with Ceramide',
    desc: 'Rice Water Face Cream is formulated with Niacinamide, Vitamin E and Ceramide. This nourishing formula helps boost skin hydration, rejuvenate ageing skin and improve skin elasticity and firmness. Designed to support smooth, hydrated and healthy-looking skin. Comes in a 50g jar.',
    price: '₹850',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/80.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/80.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-058',
    slug: 'retinol-face-cream',
    title: 'Retinol Face Cream',
    desc: 'Retinol Face Cream is formulated with Retinol, Niacinamide, Hyaluronic Acid and Alpha Arbutin. This skincare formulation is designed to support collagen production and help reduce the appearance of fine lines and wrinkles. Its paraben-free and sulphate-free formula helps maintain smooth and healthy-looking skin.',
    price: '₹950',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/81.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/81.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-059',
    slug: 'gentle-skin-cleanser',
    title: 'Gentle Skin Cleanser',
    desc: 'Gentle Skin Cleanser is formulated with Aquaxyl, Hyaluronic Acid, Pro Vitamin B5 and Niacinamide. Its pH-balanced formula gently cleanses and soothes the skin without causing dryness. Designed to help maintain skin hydration and softness. Free from parabens and harsh chemicals. Comes in a 100ml bottle.',
    price: '₹450',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/82.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300211/82.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-060',
    slug: 'caffeine-under-eye-gel',
    title: 'Caffeine Under Eye Gel',
    desc: 'Under Eye Gel is enriched with Caffeine, Lemon Extract and Cucumber Extract. This refreshing formula is designed to help reduce the appearance of dark circles and under-eye puffiness while hydrating and soothing the delicate skin around the eyes. Its paraben-free and sulphate-free formulation comes in a 30g jar.',
    price: '₹490',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/83.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/83.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-061',
    slug: 'anti-acne-skin-cleanser',
    title: 'Anti Acne Skin Cleanser',
    desc: 'Anti Acne Skin Cleanser is formulated with Aquaxyl, Acne Buster+, Salicylic Acid and Green Tea. This pH-balanced formula is designed to deeply cleanse the skin, control excess oil production and help maintain healthy, refreshed skin. Comes in a 100ml bottle.',
    price: '₹450',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/84.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/84.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-062',
    slug: 'vitamin-c-niacinamide-face-toner',
    title: 'Face Toner',
    desc: 'Face Toner is formulated with Vitamin C, Niacinamide, Witch Hazel Extract and Rose Water. This refreshing toner helps infuse the skin with nutrients, balance skin pH, brighten skin tone and boost hydration. Designed to support refreshed and healthy-looking skin. Comes in a 100ml bottle.',
    price: '₹650',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/85.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/85.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-063',
    slug: 'rice-water-hydrating-body-lotion',
    title: 'Rice Water Body Lotion',
    desc: 'Rice Water Body Lotion is formulated with Rice Water, Ceramide and Alpha Arbutin. This nourishing formula deeply hydrates and nourishes the skin while helping improve skin brightness and promote an even-looking skin tone. Designed to support soft, smooth and hydrated skin.',
    price: '₹899',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/86.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/86.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-064',
    slug: 'mani-pedi-kit',
    title: 'Mani Pedi Kit',
    desc: 'Mani Pedi Kit is a complete 6-step foot and hand care kit designed for a comprehensive skincare routine. It includes Cuticle Cream (100ml), Salt Soak (100gm), Cleanser (100ml), Scrub (100ml), Pack (100gm) and Cream (100ml).',
    price: '₹2,850',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/87.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300212/87.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-065',
    slug: 'glutathione-peel-off-face-mask',
    title: 'Glutathione Peel Off Face Mask',
    desc: 'Glutathione Peel Off Face Mask is formulated with Glutathione, Vitamin C, Silver Dust and Alpha Arbutin. This skincare mask is designed to help improve the appearance of dark spots and pigmentation while promoting a brighter, more radiant-looking complexion. Comes in a 100g jar.',
    price: '₹750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300213/88.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300213/88.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-066',
    slug: 'de-tan-bodywash',
    title: 'De-Tan Bodywash',
    desc: 'De-Tan Bodywash is formulated with Niacinamide, Aloe Vera, Licorice Root Extract and Glycerin. Enriched with Rice Water and starch beads, this body wash helps cleanse the skin, reduce the appearance of tan and uneven skin tone, and improve skin radiance. Comes in a 300ml bottle.',
    price: '₹690',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300213/89.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300213/89.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-067',
    slug: 'black-charcoal-enzyme-scrub',
    title: 'Black Charcoal Enzyme Scrub',
    desc: 'Black Charcoal Enzyme Scrub is enriched with natural fruit extracts and activated charcoal beads. Its gentle exfoliating formula helps deeply cleanse the skin, remove dead skin cells and eliminate impurities, leaving skin feeling clean, smooth and refreshed. Comes in a 100g jar.',
    price: '₹750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300214/90.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300214/90.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-068',
    slug: 'korean-2-step-anti-acne-ritual',
    title: 'Korean 2-Step Anti Acne Ritual',
    desc: 'Korean 2-Step Anti Acne Ritual is a skincare kit featuring Step 1 Anti Acne Detox Mask and Step 2 Acne Defence Ampoule. The advanced triple-layer formula is designed to absorb excess oil, unclog pores, remove dirt and impurities, and soothe acne-prone skin.',
    price: '₹1,450',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/91.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/91.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-069',
    slug: 'korean-2-step-de-tan-ritual',
    title: 'Korean 2-Step De-Tan Ritual',
    desc: 'Korean 2-Step De-Tan Ritual is a skincare kit featuring Step 1 Korean De-Tan Ampoule and Step 2 Korean De-Tan Face Mask. This two-step treatment is designed to prepare the skin for de-tan treatment, enhance skin brightness, improve skin texture and support skin renewal.',
    price: '₹1,450',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/92.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/92.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-070',
    slug: 'sunscreen-body-lotion-spf-30',
    title: 'Sunscreen Body Lotion SPF 30',
    desc: 'Sunscreen Body Lotion SPF 30 is enriched with Glutathione, Aloe Vera and Vitamin E. This nourishing formula helps protect the skin from sun exposure while keeping it soft, moisturized and hydrated throughout the day. Comes in a 200ml pump bottle.',
    price: '₹750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/93.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/93.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-071',
    slug: 'sunscreen-spray-spf-70',
    title: 'Sunscreen Spray SPF 70+',
    desc: 'Sunscreen Spray SPF 70+ provides broad-spectrum protection against harmful UVA and UVB rays. Its non-sticky and water-resistant formula is designed to help reduce the appearance of sun spots, tanning, pigmentation and signs of ageing. Comes in a 150ml spray bottle.',
    price: '₹950',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/94.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/94.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-072',
    slug: 'sunscreen-gel-spf-50',
    title: 'Sunscreen Gel SPF 50++',
    desc: 'Sunscreen Gel SPF 50++ provides PA+++ UVA/UVB protection. Its ultra-light, non-comedogenic matte formula is enriched with Zinc and Vitamin C. The non-oily formula is designed to provide sun protection while keeping skin comfortable. Suitable for all skin types. Comes in a 60g tube.',
    price: '₹899',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300216/95.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300216/95.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-073',
    slug: 'aqua-sunscreen-spf-50',
    title: 'Aqua Sunscreen SPF 50+++',
    desc: 'Aqua Sunscreen SPF 50+++ is formulated with Phyto Extract, Hyaluronic Acid, Niacinamide and Vitamin E. Its hydrating aqua-based formula helps protect the skin from sun exposure while helping reduce the appearance of sun spots, tanning, pigmentation and signs of ageing. Comes in a 50g pump bottle.',
    price: '₹899',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/96.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300215/96.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-074',
    slug: 'glow-peel',
    title: 'Glow Peel',
    desc: 'Glow Peel is a professional skincare formulation designed to provide an instant skin-tightening feel. Its lightweight, fast-absorbing formula helps hydrate and smooth the skin while enhancing natural radiance and delivering a fresh, glowing appearance. Comes in a 30ml bottle.',
    price: '₹1,850',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300216/97.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300216/97.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-075',
    slug: 'glutathione-peel',
    title: 'Glutathione Peel',
    desc: 'Glutathione Peel is a professional skincare formulation enriched with 20% Glutathione. It helps reduce the appearance of tanning and dullness, improve uneven skin tone and provide antioxidant protection. Designed for professional skincare use. Comes in a 30ml bottle.',
    price: '₹1,850',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300216/98.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300216/98.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-076',
    slug: 'yellow-peel',
    title: 'Yellow Peel',
    desc: 'Yellow Peel is a professional skincare formulation containing Retinol 20%, Kojic Acid 10%, Glycolic Acid 30% and Lactic Acid 20%. It is designed to exfoliate dead skin cell build-up, improve skin texture and reduce the appearance of tanning, rough skin, acne scars and enlarged pores. Comes in a 30ml dropper bottle.',
    price: '₹2,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/99.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/99.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-077',
    slug: 'glow-oxygluta-glycolic-peel-50',
    title: 'Glow Oxygluta Glycolic Peel 50%',
    desc: 'Glow Oxygluta Glycolic Peel 50% is a professional skincare exfoliating formulation designed to remove dead skin cells, clear surface build-up and reduce the appearance of tanning. It helps promote skin renewal by exfoliating rough, dull-looking skin to reveal a fresher complexion. Comes in a 30ml bottle.',
    price: '₹1,850',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/100.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/100.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-078',
    slug: 'glow-oxygluta-neutralizer-post-peel-spray',
    title: 'Glow Oxygluta Neutralizer (Post Peel Spray)',
    desc: 'Glow Oxygluta Neutralizer Post Peel Spray is formulated to instantly neutralize acids after peeling treatments, help balance the skin pH level and maintain hydration. Its soothing formula helps calm and comfort the skin. Enriched with Hyaluronic Acid and Aloe Vera Extract, this 100ml spray is designed for post-peel skincare routines.',
    price: '₹690',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/101.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/101.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-079',
    slug: 'glow-oxygluta-peeling-cleanser-gel',
    title: 'Glow Oxygluta Peeling Cleanser Gel',
    desc: 'Glow Oxygluta Peeling Cleanser Gel is an exfoliating skincare formulation enriched with Glutathione, Glycerin and Cucumber Extract. It helps remove dead skin cells, surface impurities and excess oil while reducing dullness and the appearance of tanning. Its gentle peeling action helps reveal smoother, fresher-looking and brighter skin. Comes in a 100ml tube.',
    price: '₹500',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/102.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300217/102.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-080',
    slug: 'glow-oxygluta-advance-marine-collagen-powder',
    title: 'Glow Oxygluta Advance Marine Collagen Powder',
    desc: 'Glow Oxygluta Advance Marine Collagen Powder is a nutritional supplement formulated with 5g Marine Collagen, Glutathione 200mg and Resveratrol. Enriched with Hyaluronic Acid, Vitamin C, Zinc and Biotin, it is designed to support healthy-looking skin, stronger nails and healthy hair. Comes in a convenient powder format.',
    price: '₹2,350',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/103.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/103.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-081',
    slug: 'marine-collagen-powder',
    title: 'Marine Collagen Powder',
    desc: 'Marine Collagen Powder is formulated with Type 1 and Type 3 Marine Collagen, providing 5g of collagen per serving. Enriched with Hyaluronic Acid, Vitamin C, Zinc and Biotin, it is designed to support healthy-looking skin, nail strength and hair health. A convenient nutritional supplement for daily wellness routines.',
    price: '₹1,750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/104.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/104.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-082',
    slug: 'botox-cream-with-collagen',
    title: 'Botox Cream With Collagen',
    desc: 'Botox Cream With Collagen is a skin-repairing and brightening cream enriched with Blady Grass, Collagen and Sodium Hyaluronate. Its nourishing formula helps improve skin hydration, support elasticity and reduce the appearance of fine lines and wrinkles. Designed to promote naturally smooth, youthful-looking and radiant skin. Comes in a 50g jar.',
    price: '₹850',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/105.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/105.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-083',
    slug: 'collagen-peptide-face-serum',
    title: 'Collagen Peptide Face Serum',
    desc: 'Collagen Peptide Face Serum is formulated with Collagen, Cica Exosomes, Peptides and Hyaluronic Acid. Its advanced skincare formula helps reduce the appearance of fine lines, improve skin firmness and support skin repair. It helps enhance skin texture, hydration and overall appearance, leaving skin looking smoother and healthier.',
    price: '₹1,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/106.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300218/106.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-084',
    slug: 'glutathione-vitamin-c-facial-sheet-mask',
    title: 'Glutathione & Vitamin C Facial Sheet Mask',
    desc: 'Glutathione & Vitamin C Facial Sheet Mask is formulated with Glutathione, Hyaluronic Acid, Vitamin C and Glycolic Acid. It helps improve skin appearance, reduce the look of pigmentation and promote a brighter, more even-looking complexion. Suitable for all skin types. Comes in a pack of 10 sheet masks.',
    price: '₹1,400',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300219/107.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300219/107.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-085',
    slug: 'rice-water-facial-sheet-mask',
    title: 'Rice Water Facial Sheet Mask',
    desc: 'Rice Water Facial Sheet Mask is formulated with Rice Water, Hyaluronic Acid, Kakadu Plum Extract and Vitamin E. It helps hydrate and nourish the skin while improving complexion and promoting a smoother, brighter and more radiant appearance. Inspired by Korean glass skin care, it is suitable for all skin types. Comes in a pack of 10 sheet masks.',
    price: '₹1,400',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300219/108.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300219/108.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-086',
    slug: 'marine-collagen-peptide-facial-sheet-mask',
    title: 'Marine Collagen Peptide Facial Sheet Mask',
    desc: 'Marine Collagen Peptide Facial Sheet Mask is formulated with Hydrolyzed Collagen, Vitamin E, Hyaluronic Acid and Glycolic Acid. It helps hydrate and nourish the skin while improving firmness and promoting a plumper, smoother appearance. Suitable for all skin types. Comes in a pack of 10 sheet masks.',
    price: '₹1,400',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/109.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/109.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-087',
    slug: 'korean-glowing-skin-facial-sheet-mask',
    title: 'Korean Glowing Skin Facial Sheet Mask',
    desc: 'Korean Glowing Skin Facial Sheet Mask is formulated with Korean Ginseng Extract, Licorice Extract, Hyaluronic Acid and Vitamin E. It helps hydrate and nourish the skin while supporting skin rejuvenation and a refreshed, radiant complexion. Suitable for all skin types. Comes in a pack of 10 sheet masks.',
    price: '₹1,400',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/110.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/110.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-088',
    slug: 'glutathione-facial-kit',
    title: 'Glutathione Facial Kit',
    desc: 'Glutathione Facial Kit is a complete six-step skincare treatment designed to cleanse, exfoliate, nourish and hydrate the skin. The kit includes Face Cleanser, Face Scrub, Massage Cream, Peel-Off Mask, D-Tan Face Pack and Hydrating Serum. Enriched with Glutathione, it helps improve skin appearance and promote a brighter, refreshed and radiant complexion. Each box contains 3 facial kits, with 6 sachets per kit.',
    price: '₹999',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/111.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/111.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-089',
    slug: 'rice-water-facial-kit',
    title: 'Rice Water Facial Kit',
    desc: 'Rice Water Facial Kit is a complete six-step skincare treatment designed to cleanse, exfoliate, nourish and hydrate the skin. The kit includes Face Cleanser, Face Scrub, Massage Cream, Peel-Off Mask, D-Tan Face Pack and Hydrating Serum. Enriched with Rice Water, it helps improve skin texture and promotes a brighter, refreshed and radiant complexion. Each box includes 3 facial kits, with 6 sachets per kit.',
    price: '₹1,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/112.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300220/112.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-090',
    slug: 'collagen-facial-kit',
    title: 'Collagen Facial Kit',
    desc: 'Collagen Facial Kit is a complete six-step skincare treatment designed to cleanse, exfoliate, nourish and hydrate the skin. The kit includes Face Cleanser, Face Scrub, Massage Cream, Face Pack, Hydrating Serum and Brightening Cream. Enriched with Collagen Peptide, it helps improve skin texture, support firmness and promote a smoother, brighter-looking complexion. Each box includes 3 facial kits, with 6 sachets per kit.',
    price: '₹1,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300221/113.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300221/113.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-091',
    slug: 'glutathione-facial-kit-100gm',
    title: 'Glutathione Facial Kit 100GM',
    desc: 'Glutathione Facial Kit is a complete six-step professional skincare treatment designed to cleanse, exfoliate, nourish and hydrate the skin. The kit includes Face Cleanser (15g), Face Scrub (15g), Massage Cream (15g), Face Pack (15g), D-Tan Pack (25g) and Hydrating Serum (15g). Enriched with Glutathione, it helps improve skin appearance and promotes a brighter, smoother and more radiant complexion.',
    price: '₹2,700',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300221/114.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300221/114.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-092',
    slug: 'rice-water-combo-kit',
    title: 'Rice Water Combo Kit',
    desc: 'Rice Water Combo Kit is a complete skincare set featuring Rice Water Facewash, Rice Water Serum and Rice Water Cream. Formulated with rice water and skin-nourishing ingredients, the combo helps cleanse, hydrate and nourish the skin while promoting a brighter, smoother and healthier-looking complexion.',
    price: '₹2,239',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/115.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/115.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-093',
    slug: 'anti-aging-combo-kit',
    title: 'Anti Aging Combo Kit',
    desc: 'Anti Aging Combo Kit is a complete three-step skincare routine featuring Retinol Facewash, Retinol Cream and Retinol Serum. Formulated with Retinol and skin-nourishing ingredients, it helps cleanse, hydrate and nourish the skin while supporting smoother, firmer and youthful-looking skin.',
    price: '₹2,264',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/116.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/116.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-094',
    slug: 'ctm-combo-kit',
    title: 'CTM Combo Kit',
    desc: 'CTM Combo Kit is a complete daily skincare routine featuring three essential products: Gentle Cleanser, Face Toner and Moisturizer. Designed to cleanse, refresh and hydrate the skin, this combination helps maintain skin cleanliness, moisture balance and a soft, healthy-looking complexion.',
    price: '₹1,699',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/117.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/117.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-095',
    slug: 'bioferment-shampoo',
    title: 'Bioferment Shampoo',
    desc: 'Bioferment Shampoo is formulated with Coconut Oil, Black Rice Ferment, Onion Ferment and Plant Keratin. Its nourishing formula helps improve overall hair health, reduce hair fall and provide protection against hair damage. Designed to support stronger, healthier and smoother-looking hair.',
    price: '₹750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/118.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/118.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-096',
    slug: 'conditioner',
    title: 'Conditioner',
    desc: 'Conditioner is a nourishing hair-care formulation enriched with Hyaluronic Acid, Wheat Protein, Argan Oil and Plant Keratin. It helps soothe and nourish hair, enhance shine and provide protection against hair fall. Designed to improve hair texture and leave hair looking smooth, soft and healthy.',
    price: '₹750',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/119.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/119.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-097',
    slug: 'hair-growth-oil',
    title: 'Hair Growth Oil',
    desc: 'Hair Growth Oil is formulated with Redensyl, Argan Oil, Rosemary Oil, Sunflower Oil, Onion Seed Oil and Sesame Oil. Its nourishing formula helps support hair growth, reduce hair fall and nourish the scalp. It also helps protect against premature greying and promotes stronger, healthier-looking hair. Available in 150ml and 100ml bottles.',
    price: '₹750',
    size: '150 ml',
    variants: [
      { label: '150 ml', note: 'Best value', price: '₹750' },
      { label: '100 ml', price: '₹575' },
    ],
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/120.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300222/120.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-098',
    slug: 'rosemary-hair-water',
    title: 'Rosemary Hair Water',
    desc: 'Rosemary Hair Water is formulated with Biotin, Rosemary, Panthenol and Wheat Protein. It helps add strength and shine to hair, stimulate hair growth, strengthen hair follicles and reduce dandruff. Its lightweight formula supports healthier-looking, stronger and shinier hair.',
    price: '₹499',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/121.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/121.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-099',
    slug: 'hair-growth-combo-kit',
    title: 'Hair Growth Combo Kit',
    desc: 'Hair Growth Combo Kit is a comprehensive hair-care collection featuring Hair Oil, Bioferment Shampoo, Conditioner, Hair Growth Serum, Rosemary Hair Water and Hair Growth Cream. Formulated with hair-nourishing ingredients, it helps support hair growth, reduce hair fall, strengthen hair and improve overall hair health. Available with or without Hair Mask.',
    price: '₹8,538',
    variants: [
      { label: 'Complete Kit', note: 'With Hair Mask', price: '₹8,538' },
      { label: 'Without Hair Mask', price: '₹7,639' },
    ],
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/122.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/122.png'
    ],
    category: 'Hair Care',
  },
  {
    id: 'prod-100',
    slug: 'green-tea-effervescent-tablet',
    title: 'Green Tea Effervescent Tablet',
    desc: 'Green Tea Effervescent Tablet is formulated with Garcinia Cambogia and natural herbs including Tulsi, Lemon and Ginger. It is designed to support metabolism, boost immunity and provide antioxidant benefits while supporting weight management. Comes in a box containing 20 effervescent tablets.',
    price: '₹650',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/123.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/123.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-101',
    slug: 'apple-cider-vinegar-effervescent-tablet',
    title: 'Slimjim Apple Cider Vinegar Tablet',
    desc: 'Apple Cider Vinegar (ACV) Effervescent Tablets are formulated to support weight management by helping suppress hunger and cravings. Enriched with Cinnamon and Moringa Leaf Extract, they provide additional nutritional benefits. The effervescent formula is designed for convenient consumption and fast absorption. Comes in a box containing 30 tablets (2 tubes of 15 tablets each).',
    price: '₹1,250',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/124.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300223/124.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-102',
    slug: 'keto-tablet',
    title: 'Keto Tablet',
    desc: 'Keto Tablet is formulated with Garcinia Cambogia, Green Coffee and Green Tea Extract. It is designed to support weight management, boost metabolism and support fat burning. A convenient supplement for daily wellness routines.',
    price: '₹1,150',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300224/125.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300224/125.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-103',
    slug: 'anti-cellulite-oil',
    title: 'Anti Cellulite Oil',
    desc: 'Anti Cellulite Oil is enriched with Guggal Oil, Dalchini, Cardamom and Ginger Oil. Its nourishing formulation helps reduce the appearance of cellulite and excess fat on the skin while improving skin texture and elasticity. Designed to support smoother, firmer and healthier-looking skin.',
    price: '₹890',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300224/126.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300224/126.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-104',
    slug: 'rest-and-burn-capsule',
    title: 'Rest & Burn Capsule',
    desc: 'Rest & Burn Capsule is formulated with GABA, Passion Flower, Grains of Paradise, CLA and Melatonin. It is designed to support better sleep quality, enhance REM sleep cycles and support nighttime fat metabolism. Also formulated to support appetite management and weight management.',
    price: '₹1,245',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300224/127.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300224/127.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-105',
    slug: 'l-carnitine-3000mg',
    title: 'L-Carnitine 3000mg',
    desc: 'L-Carnitine 3000mg is a liquid nutritional supplement designed to support energy production and exercise performance. It helps the body convert fat into energy, supports fat metabolism, reduces fatigue and promotes better muscle function in adults. Available in a convenient 500ml bottle.',
    price: '₹1,450',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300225/128.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300225/128.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-106',
    slug: 'weight-loss-combo-kit',
    title: 'Weight Loss Combo Kit',
    desc: 'Weight Loss Combo Kit is a comprehensive wellness collection featuring Green Tea Effervescent Tablets (40 tablets), Apple Cider Vinegar (60 tablets), Keto Tablets (60 tablets), Slimming Oil (100ml), Rest & Burn Capsules (60 capsules) and L-Carnitine Liquid (450ml). Designed to support metabolism, energy, appetite management and weight management.',
    price: '₹8,690',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300225/129.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300225/129.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-107',
    slug: 'feminine-intimate-wash',
    title: 'Feminine Intimate Wash',
    desc: 'Feminine Intimate Wash is formulated with Lactic Acid, Sea Buckthorn Oil and Tea Tree Oil. Its unique pH-balanced formula provides gentle antibacterial cleansing while helping maintain intimate hygiene and freshness.',
    price: '₹390',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/130.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/130.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-108',
    slug: 'under-arm-roll-on',
    title: 'Under Arm Roll-On',
    desc: 'Under Arm Roll-On is formulated with 4% AHA BHA to help lighten underarm pigmentation and remove dark patches. Its pH-balanced formula helps eliminate bad odour while supporting gentle cleansing and maintaining underarm freshness. Comes in a 50ml bottle.',
    price: '₹525',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300225/131.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300225/131.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-109',
    slug: 'imunsafe-vitamin-c-500',
    title: 'Imunsafe C 500',
    desc: 'Imunsafe C 500 is a nutritional supplement formulated with Vitamin C, Zinc and Vitamin D. It helps support immunity and the body’s natural defence system while providing essential nutrients for daily wellness. Available in chewable tablet form.',
    price: '₹373',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/132.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/132.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-110',
    slug: 'lip-balm-with-spf',
    title: 'Lip Balm With SPF',
    desc: 'Lip Balm With SPF is enriched with Shea Butter, Vitamin C and Rose Extracts. Its nourishing formula helps moisturize dry and cracked lips, protect against dryness and improve the appearance of lip darkness. Pack of 12 pieces.',
    price: '₹110',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/133.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/133.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-111',
    slug: 'melatonin-oral-spray',
    title: 'Melatonin Oral Spray',
    desc: 'Melatonin Oral Spray is formulated with 6mg Melatonin, 20mg Valerian Root Extract and 10mg Passion Flower Extract. It is designed to support a healthy sleep cycle, promote relaxation and help calm the mind and body. Comes in a 50ml spray bottle.',
    price: '₹699',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/134.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300226/134.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-112',
    slug: 'growmore-power-tablets',
    title: 'Growmore Power Tablets',
    desc: 'Growmore Power Tablets are formulated with Shilajit, Musli and Ashwagandha. Designed to support vitality, stamina, energy levels and overall wellness. The formula is marketed for supporting libido and helping manage fatigue and stress. Comes in a bottle containing 100 tablets.',
    price: '₹1,180',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300227/135.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300227/135.png'
    ],
    category: 'Health & Wellness',
  },
  {
    id: 'prod-113',
    slug: 'yubhi-ayurveda-pimple-care-kit',
    title: 'Yubhi Ayurveda Pimple Care Kit',
    desc: 'Yubhi Ayurveda Pimple Care Kit is a handmade skincare collection featuring four products: Pimple Soap, Pimple Cream, Pimple Facepack and Pimple Gel. This natural-inspired skincare kit is designed for a complete pimple-care routine, combining cleansing and skincare products in one convenient set.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300227/136.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300227/136.png'
    ],
    category: 'Personal Care',
  },
  {
    id: 'prod-114',
    slug: 'yubhi-ayurveda-kumkumadi-facial-kit',
    title: 'Yubhi Ayurveda Kumkumadi Facial Kit',
    desc: 'Yubhi Ayurveda Kumkumadi Facial Kit is a five-step Ayurvedic skincare routine enriched with Kumkumadi Tailam, saffron and Ayurvedic herbs. The kit includes Step 1 Cleanser, Step 2 Scrub, Step 3 Massage Cream, Step 4 Gel and Step 5 Face Pack. Designed to cleanse, exfoliate, nourish, hydrate and enhance the natural glow of the skin.',
    price: '₹',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300228/137.png',
    images: [
      'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300228/137.png'
    ],
    category: 'Personal Care',
  },
]

export const slugify = (title: string) =>
  title.toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** Cart/order title for a chosen variant, e.g. "Hair Growth Oil (100 ml)". */
export const variantTitle = (p: ShopProduct, label: string) => `${p.title} (${label})`

export const findProduct = (slug: string) =>
  allProducts.find((p) => p.slug === slug) ?? allProducts.find((p) => slugify(p.title) === slug)

export const lifestyleShots = [
  {
    label: 'The Reset',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796300232/lifestyleShots.jpg',
  },
  {
    label: 'A Deep Cleanse',
    img: 'https://res.cloudinary.com/g4d4xft3/image/upload/v1796309995/lifestyleShots2.jpg',
  },
]

export const productDetails = (p: ShopProduct) => ({
  about: p.description || p.desc,
  benefits: p.benefits || [],
  size: p.size || 'See product packaging',
  userResults: [],
  ingredients: p.ingredients || [],
  howToUse: p.howToUse || '',
  clinical: [],
  info: p.faqs?.map((f) => ({
    q: f.q,
    a: f.a,
  })) || [],
})
