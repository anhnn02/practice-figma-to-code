<template>
  <div class="min-h-screen bg-bg-secondary p-8">
    <div class="max-w-5xl mx-auto space-y-8">
      <header class="space-y-2">
        <h1 class="text-h2 font-display font-semibold text-text-primary">UI Components</h1>
        <p class="text-body font-body text-text-secondary">
          Browse the design-system components generated from Figma specs.
        </p>
      </header>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          v-for="item in showcaseItems"
          :key="item.slug"
          class="text-left bg-bg-primary rounded-2xl border border-border-tertiary shadow-sm hover:shadow-md hover:border-border-primary transition-all p-6 group"
          @click="goTo(item)"
        >
          <div class="flex items-start justify-between mb-3">
            <div
              class="w-10 h-10 rounded-xl bg-bg-brand-primary text-text-brand-tertiary flex items-center justify-center text-lg font-semibold"
            >
              {{ item.glyph || '◇' }}
            </div>
            <span
              class="text-text-tertiary group-hover:text-text-brand-tertiary transition-colors"
              aria-hidden="true"
              >→</span
            >
          </div>
          <h2 class="text-h3 font-display font-semibold text-text-primary mb-1">{{ item.title }}</h2>
          <p class="text-body-small font-body text-text-secondary">{{ item.description }}</p>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { SHOWCASE_ITEMS, type ShowcaseItem } from '@/lib/showcase-items';

const router = useRouter();
const showcaseItems: ShowcaseItem[] = SHOWCASE_ITEMS;

const goTo = (item: ShowcaseItem) => router.push({ name: item.routeName });
</script>
