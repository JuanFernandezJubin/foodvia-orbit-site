import {
  ShoppingCart,
  ChefHat,
  BarChart3,
  Warehouse,
  PackageCheck,
  Coins
} from 'lucide-vue-next'
import type { Feature, ProcessStep, Testimonial } from '@/types'

// Datos estáticos del sitio con claves i18n
export const features: Feature[] = [
  { icon: ShoppingCart, titleKey: 'features.items.uiux.title', descriptionKey: 'features.items.uiux.description' },
  { icon: ChefHat, titleKey: 'features.items.webdev.title', descriptionKey: 'features.items.webdev.description' },
  { icon: BarChart3, titleKey: 'features.items.custom.title', descriptionKey: 'features.items.custom.description' },
  { icon: Warehouse, titleKey: 'features.items.seo.title', descriptionKey: 'features.items.seo.description' },
  { icon: PackageCheck, titleKey: 'features.items.support.title', descriptionKey: 'features.items.support.description' },
  { icon: Coins, titleKey: 'features.items.consulting.title', descriptionKey: 'features.items.consulting.description' }
]

export const processSteps: ProcessStep[] = [
  { titleKey: 'process.steps.discovery.title', descriptionKey: 'process.steps.discovery.description', imagePath: '/images/light/connect.svg' },
  { titleKey: 'process.steps.design.title', descriptionKey: 'process.steps.design.description', imagePath: '/images/light/optimize.svg' },
  { titleKey: 'process.steps.development.title', descriptionKey: 'process.steps.development.description', imagePath: '/images/light/track.svg' },
  { titleKey: 'process.steps.launch.title', descriptionKey: 'process.steps.launch.description', imagePath: '/images/light/launch.svg' }
]

export const testimonials: Testimonial[] = [
  { quoteKey: 'testimonials.items.testimonial1.quote', name: 'Carolina Méndez', roleKey: 'testimonials.items.testimonial1.role', avatarUrl: 'https://ipx.nuxt.com/f_auto,s_192x192/gh_avatar/SarahM19' },
  { quoteKey: 'testimonials.items.testimonial2.quote', name: 'Rodrigo Vargas', roleKey: 'testimonials.items.testimonial2.role', avatarUrl: 'https://ipx.nuxt.com/f_auto,s_192x192/gh_avatar/atinux' },
  { quoteKey: 'testimonials.items.testimonial3.quote', name: 'Valentina Ríos', roleKey: 'testimonials.items.testimonial3.role', avatarUrl: 'https://ipx.nuxt.com/f_auto,s_192x192/gh_avatar/benjamincanac' }
]

export const sectionIds = ['features', 'pricing', 'testimonials']
