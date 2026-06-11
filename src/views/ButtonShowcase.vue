<template>
  <div class="min-h-screen bg-bg-secondary p-8">
    <div class="max-w-5xl mx-auto space-y-10">
      <header class="space-y-2">
        <button
          class="text-text-secondary hover:text-text-primary text-sm font-medium flex items-center gap-1"
          @click="goHome"
        >
          <span aria-hidden="true">←</span> Back to showcases
        </button>
        <h1 class="text-h2 font-display font-semibold text-text-primary">Button</h1>
        <p class="text-text-secondary text-body font-body max-w-2xl">
          A flexible button system with five types (primary, secondary, tertiary, link color, link
          gray), four interactive states (default, disabled, loading, destructive) and optional
          leading / trailing icons or icon-only layout.
        </p>
      </header>

      <!-- Solid buttons (with label) -->
      <ShowcaseSection
        title="Solid buttons"
        description="Primary and secondary actions that emphasize a single prominent choice."
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ShowcaseRow label="Type=Primary" :items="primaryDefault" />
          <ShowcaseRow label="Type=Secondary" :items="secondaryDefault" />
          <ShowcaseRow label="Type=Tertiary" :items="tertiaryDefault" />
          <ShowcaseRow label="Destructive" :items="destructive" />
        </div>
      </ShowcaseSection>

      <!-- Link buttons -->
      <ShowcaseSection
        title="Link buttons"
        description="Inline, low-emphasis actions for navigation or ancillary tasks."
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ShowcaseRow label="Link color" :items="linkColor" />
          <ShowcaseRow label="Link gray" :items="linkGray" />
        </div>
      </ShowcaseSection>

      <!-- States -->
      <ShowcaseSection
        title="States"
        description="Disabled, loading, and hover / pressed feedback for the three solid types."
      >
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ShowcaseRow label="Disabled" :items="disabled" />
          <ShowcaseRow label="Loading" :items="loading" />
          <ShowcaseRow label="Hover / Press" :items="hover" />
        </div>
      </ShowcaseSection>

      <!-- Icon-only buttons -->
      <ShowcaseSection
        title="Icon only"
        description="Square buttons rendered without a label, commonly used in toolbars."
      >
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ShowcaseRow label="Default" :items="iconOnlyDefault" />
          <ShowcaseRow label="Disabled" :items="iconOnlyDisabled" />
          <ShowcaseRow label="Loading" :items="iconOnlyLoading" />
          <ShowcaseRow label="Destructive" :items="iconOnlyDestructive" />
        </div>
      </ShowcaseSection>

      <!-- Size variants -->
      <ShowcaseSection title="Size variants" description="Medium (48px) and small (36px).">
        <div class="flex flex-wrap items-end gap-6">
          <Button label="Medium" size="md" />
          <Button label="Small" size="sm" />
          <Button label="Medium loading" size="md" loading />
          <Button label="Medium disabled" size="md" disabled />
        </div>
      </ShowcaseSection>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import Button from '@/components/Button.vue';
import ShowcaseSection from '@/components/showcase/ShowcaseSection.vue';
import ShowcaseRow from '@/components/showcase/ShowcaseRow.vue';

const router = useRouter();

const goHome = () => router.push({ name: 'Home' });

// Each row groups the variants that share a specific configuration of props.
const primaryDefault = [
  { props: { label: 'Action', type: 'primary' as const, leadingIcon: true, trailingIcon: true } },
  { props: { label: 'Action', type: 'primary' as const, leadingIcon: true } },
  { props: { label: 'Action', type: 'primary' as const } },
];

const secondaryDefault = [
  {
    props: {
      label: 'Action',
      type: 'secondary' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
  { props: { label: 'Action', type: 'secondary' as const, leadingIcon: true } },
  { props: { label: 'Action', type: 'secondary' as const } },
];

const tertiaryDefault = [
  {
    props: {
      label: 'Action',
      type: 'tertiary' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
  { props: { label: 'Action', type: 'tertiary' as const, leadingIcon: true } },
  { props: { label: 'Action', type: 'tertiary' as const } },
];

const destructive = [
  {
    props: {
      label: 'Action',
      type: 'primary' as const,
      state: 'destructive' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
  {
    props: {
      label: 'Button CTA',
      type: 'secondary' as const,
      state: 'destructive' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
  {
    props: {
      label: 'Action',
      type: 'tertiary' as const,
      state: 'destructive' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
];

const linkColor = [
  {
    props: {
      label: 'Action',
      type: 'link-color' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
  { props: { label: 'Action', type: 'link-color' as const, leadingIcon: true } },
];

const linkGray = [
  {
    props: {
      label: 'Action',
      type: 'link-gray' as const,
      leadingIcon: true,
      trailingIcon: true,
    },
  },
  { props: { label: 'Action', type: 'link-gray' as const, leadingIcon: true } },
];

const disabled = [
  { props: { label: 'Action', type: 'primary' as const, leadingIcon: true, trailingIcon: true, disabled: true } },
  { props: { label: 'Action', type: 'secondary' as const, leadingIcon: true, trailingIcon: true, disabled: true } },
  { props: { label: 'Action', type: 'tertiary' as const, leadingIcon: true, trailingIcon: true, disabled: true } },
];

const loading = [
  { props: { label: 'Action', type: 'primary' as const, leadingIcon: true, trailingIcon: true, loading: true } },
  { props: { label: 'Action', type: 'secondary' as const, leadingIcon: true, trailingIcon: true, loading: true } },
  { props: { label: 'Action', type: 'tertiary' as const, leadingIcon: true, trailingIcon: true, loading: true } },
];

const hover = [
  { props: { label: 'Hover me', type: 'primary' as const } },
  { props: { label: 'Hover me', type: 'secondary' as const } },
  { props: { label: 'Hover me', type: 'tertiary' as const } },
];

const iconOnlyDefault = [
  { props: { type: 'primary' as const, iconOnly: true, leadingIcon: true } },
  { props: { type: 'secondary' as const, iconOnly: true, leadingIcon: true } },
  { props: { type: 'tertiary' as const, iconOnly: true, leadingIcon: true } },
];

const iconOnlyDisabled = [
  { props: { type: 'primary' as const, iconOnly: true, leadingIcon: true, disabled: true } },
  { props: { type: 'secondary' as const, iconOnly: true, leadingIcon: true, disabled: true } },
  { props: { type: 'tertiary' as const, iconOnly: true, leadingIcon: true, disabled: true } },
];

const iconOnlyLoading = [
  { props: { type: 'primary' as const, iconOnly: true, leadingIcon: true, loading: true } },
  { props: { type: 'secondary' as const, iconOnly: true, leadingIcon: true, loading: true } },
  { props: { type: 'tertiary' as const, iconOnly: true, leadingIcon: true, loading: true } },
];

const iconOnlyDestructive = [
  { props: { type: 'primary' as const, iconOnly: true, leadingIcon: true, state: 'destructive' as const } },
  { props: { type: 'secondary' as const, iconOnly: true, leadingIcon: true, state: 'destructive' as const } },
  { props: { type: 'tertiary' as const, iconOnly: true, leadingIcon: true, state: 'destructive' as const } },
];
</script>
