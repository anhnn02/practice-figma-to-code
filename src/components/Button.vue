<template>
  <button
    :type="htmlType"
    :disabled="isDisabled"
    :class="buttonClasses"
    @click="handleClick"
  >
    <!-- Leading icon -->
    <span v-if="hasLeadingIcon" :class="iconClasses">
      <slot name="leading-icon">
        <PlaceholderIcon :icon-color="iconColor" />
      </slot>
    </span>

    <!-- Label -->
    <span v-if="!iconOnly" :class="textClasses">
      <slot>{{ label }}</slot>
    </span>

    <!-- Trailing icon -->
    <span v-if="hasTrailingIcon && !iconOnly" :class="iconClasses">
      <slot name="trailing-icon">
        <PlaceholderIcon :icon-color="iconColor" />
      </slot>
    </span>

    <!-- Loading spinner (overrides content but keeps width) -->
    <span v-if="loading" :class="loadingClasses" aria-hidden="true">
      <LoadingSpinner :spinner-color="iconColor" :track-color="loadingTrackColor" />
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import PlaceholderIcon from './button/PlaceholderIcon.vue';
import LoadingSpinner from './button/LoadingSpinner.vue';

export type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'link-color' | 'link-gray';
export type ButtonState = 'default' | 'disabled' | 'loading' | 'destructive';
export type ButtonSize = 'md' | 'sm';
export type ButtonHtmlType = 'button' | 'submit' | 'reset';

const props = withDefaults(
  defineProps<{
    label?: string;
    type?: ButtonType;
    state?: ButtonState;
    size?: ButtonSize;
    iconOnly?: boolean;
    leadingIcon?: boolean;
    trailingIcon?: boolean;
    loading?: boolean;
    disabled?: boolean;
    block?: boolean;
    htmlType?: ButtonHtmlType;
  }>(),
  {
    label: 'Action',
    type: 'primary',
    state: 'default',
    size: 'md',
    iconOnly: false,
    leadingIcon: false,
    trailingIcon: false,
    loading: false,
    disabled: false,
    block: false,
    htmlType: 'button',
  },
);

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void;
}>();

const effectiveState = computed<ButtonState>(() => {
  if (props.disabled) return 'disabled';
  if (props.loading) return 'loading';
  return props.state;
});

const isDisabled = computed(() => effectiveState.value === 'disabled' || props.loading);

const hasLeadingIcon = computed(
  () => (props.leadingIcon || props.iconOnly || props.loading) && !props.trailingIcon,
);

const hasTrailingIcon = computed(() => props.trailingIcon && !props.loading);

// ---------- Style maps (per design tokens) ----------

// Background
const bgClass = computed<string>(() => {
  const t = props.type;
  const s = effectiveState.value;

  // Link buttons have no background fill
  if (t === 'link-color' || t === 'link-gray') return 'bg-transparent';

  if (t === 'primary') {
    if (s === 'disabled') return 'bg-bg-disabled';
    if (s === 'loading') return 'bg-fg-quaternary';
    if (s === 'destructive') return 'bg-bg-error-solid';
    return 'bg-bg-primary-solid hover:bg-bg-brand-section active:bg-bg-brand-section';
  }
  if (t === 'secondary') {
    if (s === 'disabled') return 'bg-bg-disabled';
    if (s === 'loading') return 'bg-bg-primary-hover';
    if (s === 'destructive') return 'bg-bg-error';
    return 'bg-bg-secondary-solid hover:bg-bg-brand-primary active:bg-bg-brand-primary';
  }
  // tertiary
  if (s === 'disabled') return 'bg-bg-primary';
  if (s === 'loading') return 'bg-bg-primary-hover';
  if (s === 'destructive') return 'bg-bg-primary';
  return 'bg-bg-primary hover:bg-bg-primary-hover active:bg-bg-primary-hover';
});

// Border
const borderClass = computed<string>(() => {
  const t = props.type;
  const s = effectiveState.value;

  if (t === 'primary') {
    if (s === 'destructive' || s === 'loading' || s === 'default') {
      return 'border border-transparent';
    }
    return 'border border-border-disabled-subtle';
  }
  if (t === 'secondary') return 'border border-transparent';
  // tertiary
  if (s === 'disabled') return 'border border-border-disabled-subtle';
  if (s === 'loading') return 'border border-border-primary';
  if (s === 'destructive') return 'border border-fg-error';
  return 'border border-border-primary hover:border-border-secondary';
});

// Text / icon color
const textColor = computed<string>(() => {
  const t = props.type;
  const s = effectiveState.value;

  if (t === 'link-color') {
    if (s === 'disabled') return 'text-text-disabled';
    return 'text-text-brand-secondary';
  }
  if (t === 'link-gray') {
    if (s === 'disabled') return 'text-text-disabled';
    return 'text-text-secondary';
  }
  if (s === 'disabled') return 'text-text-disabled';
  if (s === 'destructive') return 'text-text-error';
  if (t === 'tertiary') return 'text-text-secondary';
  return 'text-text-primary-on-brand';
});

const iconColor = computed<string>(() => {
  const t = props.type;
  const s = effectiveState.value;

  if (t === 'link-color') {
    if (s === 'disabled') return 'var(--colors-fg-disabled)';
    return 'var(--colors-text-brand-secondary)';
  }
  if (t === 'link-gray') {
    if (s === 'disabled') return 'var(--colors-fg-disabled)';
    return 'var(--colors-text-secondary)';
  }
  if (s === 'disabled') return 'var(--colors-fg-disabled)';
  if (s === 'destructive') return 'var(--colors-fg-error)';
  if (t === 'tertiary') return 'var(--colors-text-secondary)';
  return 'var(--colors-text-primary-on-brand)';
});

const loadingTrackColor = computed<string>(() => {
  if (props.type === 'link-color') return 'rgba(47, 97, 243, 0.3)';
  if (props.type === 'link-gray') return 'rgba(54, 63, 114, 0.3)';
  if (props.type === 'tertiary') return 'rgba(54, 63, 114, 0.3)';
  return 'rgba(255, 255, 255, 0.3)';
});

// Sizes / layout — using arbitrary values to keep pixel-perfect Figma match.
const sizeClasses = computed<string>(() => {
  if (props.iconOnly) {
    return props.size === 'sm' ? 'w-9 h-9' : 'w-12 h-12';
  }
  if (props.type === 'link-color' || props.type === 'link-gray') {
    return 'h-5 gap-[4px]';
  }
  // md: 48px height, 12/16 padding, 8px gap, 12 radius | sm: 36px, 6/16 padding, 6 gap, 10 radius
  if (props.size === 'sm') {
    return 'h-9 px-4 py-1.5 gap-1.5 rounded-[10px]';
  }
  return 'h-12 px-4 py-3 gap-2 rounded-xl';
});

const radiusClass = computed<string>(() => {
  if (props.type === 'link-color' || props.type === 'link-gray') return 'rounded-none';
  if (props.iconOnly) return 'rounded-xl';
  return '';
});

const textClasses = computed<string>(() => {
  const base =
    'font-body font-semibold text-center whitespace-nowrap leading-6 tracking-normal';
  if (props.size === 'sm' && props.type !== 'link-color' && props.type !== 'link-gray') {
    return 'text-[15px] leading-5 font-medium ' + base;
  }
  if (props.type === 'link-color' || props.type === 'link-gray') {
    return 'text-[15px] leading-5 font-medium ' + base;
  }
  return 'text-[17px] ' + base;
});

const iconClasses = computed<string>(() => {
  if (props.type === 'link-color' || props.type === 'link-gray') {
    return 'inline-flex items-center justify-center w-4 h-4 shrink-0';
  }
  if (props.iconOnly) return 'inline-flex items-center justify-center shrink-0';
  return 'inline-flex items-center justify-center w-5 h-5 shrink-0';
});

const loadingClasses = computed<string>(() => 'inline-flex items-center justify-center shrink-0');

const buttonClasses = computed<string>(() => {
  const layout =
    'inline-flex items-center justify-center select-none whitespace-nowrap no-underline transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-fg-brand-secondary focus-visible:ring-offset-2 appearance-none';
  const disabled = isDisabled.value ? 'cursor-not-allowed opacity-100' : 'cursor-pointer';
  const block = props.block ? 'w-full' : '';
  return [
    layout,
    sizeClasses.value,
    radiusClass.value,
    bgClass.value,
    borderClass.value,
    textColor.value,
    disabled,
    block,
  ]
    .filter(Boolean)
    .join(' ');
});

function handleClick(e: MouseEvent) {
  if (isDisabled.value) {
    e.preventDefault();
    return;
  }
  emit('click', e);
}
</script>

<style scoped>
button {
  -webkit-tap-highlight-color: transparent;
  text-decoration: none;
}
</style>
