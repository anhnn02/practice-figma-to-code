<template>
  <section class="bg-bg-primary rounded-2xl border border-border-tertiary shadow-sm p-6 space-y-5">
    <div class="space-y-1">
      <h2 class="text-h3 font-display font-semibold text-text-primary">{{ title }}</h2>
      <p v-if="description" class="text-body-small font-body text-text-secondary">
        {{ description }}
      </p>
    </div>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
}>();
</script>
