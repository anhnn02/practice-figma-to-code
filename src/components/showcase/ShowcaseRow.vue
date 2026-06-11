<template>
  <div class="space-y-3">
    <p class="text-caption font-body font-medium text-text-tertiary uppercase tracking-wider">
      {{ label }}
    </p>
    <div class="flex flex-wrap items-center gap-3 min-h-[3rem]">
      <template v-for="(item, index) in items" :key="index">
        <Button v-bind="item.props" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/Button.vue';

defineProps<{
  label: string;
  items: Array<{ props: Record<string, unknown> }>;
}>();
</script>
