<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M17.1709 9.99984C17.1709 6.03966 13.9605 2.82929 10.0003 2.82929C6.04014 2.82929 2.82978 6.03966 2.82978 9.99984C2.82978 13.96 6.04014 17.1704 10.0003 17.1704C13.9605 17.1704 17.1709 13.96 17.1709 9.99984ZM18.3337 9.99984C18.3337 14.6022 14.6027 18.3332 10.0003 18.3332C5.39795 18.3332 1.66699 14.6022 1.66699 9.99984C1.66699 5.39746 5.39795 1.6665 10.0003 1.6665C14.6027 1.6665 18.3337 5.39746 18.3337 9.99984Z"
      :fill="iconColor"
    />
  </svg>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    iconColor?: string;
    size?: number;
  }>(),
  {
    iconColor: 'currentColor',
    size: 20,
  },
);
</script>
