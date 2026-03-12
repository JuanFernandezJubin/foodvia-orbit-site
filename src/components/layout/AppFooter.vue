<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { newsletterSchema } from '@/schemas/newsletter'
import AppLogo from './AppLogo.vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

// Footer con columnas de links, newsletter con validación Zod y redes sociales
const { t } = useI18n()

const email = ref('')
const subscribeMessage = ref('')
const subscribeError = ref(false)

function handleSubscribe() {
  const result = newsletterSchema.safeParse({ email: email.value })
  if (result.success) {
    subscribeMessage.value = t('footer.newsletter.success')
    subscribeError.value = false
    email.value = ''
  } else {
    subscribeMessage.value = t('footer.newsletter.error')
    subscribeError.value = true
  }
}

const columns = [
  {
    titleKey: 'footer.columns.services.title',
    links: [
      'footer.columns.services.uiux',
      'footer.columns.services.webdev',
      'footer.columns.services.custom',
      'footer.columns.services.consulting'
    ]
  },
  {
    titleKey: 'footer.columns.company.title',
    links: [
      'footer.columns.company.about',
      'footer.columns.company.projects',
      'footer.columns.company.team',
      'footer.columns.company.blog'
    ]
  },
  {
    titleKey: 'footer.columns.resources.title',
    links: [
      'footer.columns.resources.docs',
      'footer.columns.resources.support',
      'footer.columns.resources.faq',
      'footer.columns.resources.contact'
    ]
  }
]
</script>

<template>
  <footer class="border-t border-border bg-background">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
        <div class="lg:col-span-2 space-y-4">
          <AppLogo />
          <p class="text-sm text-muted-foreground max-w-xs mt-4">
            {{ t('footer.newsletter.label') }}
          </p>
          <form @submit.prevent="handleSubscribe" class="flex gap-2 max-w-sm">
            <Input
              v-model="email"
              type="email"
              :placeholder="t('footer.newsletter.placeholder')"
              class="flex-1"
            />
            <Button type="submit" size="sm">
              {{ t('footer.newsletter.button') }}
            </Button>
          </form>
          <p
            v-if="subscribeMessage"
            :class="['text-xs mt-1', subscribeError ? 'text-destructive' : 'text-primary']"
          >
            {{ subscribeMessage }}
          </p>
        </div>

        <div v-for="col in columns" :key="col.titleKey" class="space-y-3">
          <h4 class="text-sm font-semibold text-foreground">{{ t(col.titleKey) }}</h4>
          <ul class="space-y-2">
            <li v-for="linkKey in col.links" :key="linkKey">
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ t(linkKey) }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Separator class="my-8" />

      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-muted-foreground">
          {{ t('footer.copyright') }} &bull; &copy; {{ new Date().getFullYear() }}
        </p>
        <div class="flex items-center gap-3">
          <a href="https://linkedin.com/company/foodvia" target="_blank" aria-label="LinkedIn" class="text-muted-foreground hover:text-foreground transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <a href="https://instagram.com/foodvia" target="_blank" aria-label="Instagram" class="text-muted-foreground hover:text-foreground transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
