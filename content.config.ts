import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // Textos legais (política e termos), escritos em Markdown em content/.
    legal: defineCollection({
      type: 'page',
      source: '*.md',
      schema: z.object({
        atualizado: z.string(),
      }),
    }),
  },
})
