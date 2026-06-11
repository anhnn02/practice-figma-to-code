/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0_0_0.d.ts" />
import { computed } from 'vue';
import PlaceholderIcon from './button/PlaceholderIcon.vue';
import LoadingSpinner from './button/LoadingSpinner.vue';
const props = withDefaults(defineProps(), {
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
});
const emit = defineEmits();
const effectiveState = computed(() => {
    if (props.disabled)
        return 'disabled';
    if (props.loading)
        return 'loading';
    return props.state;
});
const isDisabled = computed(() => effectiveState.value === 'disabled' || props.loading);
const hasLeadingIcon = computed(() => (props.leadingIcon || props.iconOnly || props.loading) && !props.trailingIcon);
const hasTrailingIcon = computed(() => props.trailingIcon && !props.loading);
// ---------- Style maps (per design tokens) ----------
// Background
const bgClass = computed(() => {
    const t = props.type;
    const s = effectiveState.value;
    // Link buttons have no background fill
    if (t === 'link-color' || t === 'link-gray')
        return 'bg-transparent';
    if (t === 'primary') {
        if (s === 'disabled')
            return 'bg-bg-disabled';
        if (s === 'loading')
            return 'bg-fg-quaternary';
        if (s === 'destructive')
            return 'bg-bg-error-solid';
        return 'bg-bg-primary-solid hover:bg-bg-brand-section active:bg-bg-brand-section';
    }
    if (t === 'secondary') {
        if (s === 'disabled')
            return 'bg-bg-disabled';
        if (s === 'loading')
            return 'bg-bg-primary-hover';
        if (s === 'destructive')
            return 'bg-bg-error';
        return 'bg-bg-secondary-solid hover:bg-bg-brand-primary active:bg-bg-brand-primary';
    }
    // tertiary
    if (s === 'disabled')
        return 'bg-bg-primary';
    if (s === 'loading')
        return 'bg-bg-primary-hover';
    if (s === 'destructive')
        return 'bg-bg-primary';
    return 'bg-bg-primary hover:bg-bg-primary-hover active:bg-bg-primary-hover';
});
// Border
const borderClass = computed(() => {
    const t = props.type;
    const s = effectiveState.value;
    if (t === 'primary') {
        // gradient border 1px (white-to-white) — implement as 1px transparent so we can pair with gradient via inline style
        if (s === 'destructive' || s === 'loading' || s === 'default') {
            return 'border border-transparent';
        }
        return 'border border-border-disabled-subtle';
    }
    if (t === 'secondary')
        return 'border border-transparent';
    // tertiary
    if (s === 'disabled')
        return 'border border-border-disabled-subtle';
    if (s === 'loading')
        return 'border border-border-primary';
    if (s === 'destructive')
        return 'border border-fg-error';
    return 'border border-border-primary hover:border-border-secondary';
});
// Text / icon color
const textColor = computed(() => {
    const t = props.type;
    const s = effectiveState.value;
    if (t === 'link-color') {
        if (s === 'disabled')
            return 'text-text-disabled';
        return 'text-text-brand-secondary';
    }
    if (t === 'link-gray') {
        if (s === 'disabled')
            return 'text-text-disabled';
        return 'text-text-secondary';
    }
    if (s === 'disabled')
        return 'text-text-disabled';
    if (s === 'destructive')
        return 'text-text-error';
    if (t === 'tertiary')
        return 'text-text-secondary';
    // primary & secondary -> white text
    return 'text-text-primary-on-brand';
});
const iconColor = computed(() => {
    const t = props.type;
    const s = effectiveState.value;
    if (t === 'link-color') {
        if (s === 'disabled')
            return 'var(--colors-fg-disabled)';
        return 'var(--colors-text-brand-secondary)';
    }
    if (t === 'link-gray') {
        if (s === 'disabled')
            return 'var(--colors-fg-disabled)';
        return 'var(--colors-text-secondary)';
    }
    if (s === 'disabled')
        return 'var(--colors-fg-disabled)';
    if (s === 'destructive')
        return 'var(--colors-fg-error)';
    if (t === 'tertiary')
        return 'var(--colors-text-secondary)';
    return 'var(--colors-text-primary-on-brand)';
});
const loadingTrackColor = computed(() => {
    if (props.type === 'link-color')
        return 'rgba(47, 97, 243, 0.3)';
    if (props.type === 'link-gray')
        return 'rgba(54, 63, 114, 0.3)';
    if (props.type === 'tertiary')
        return 'rgba(54, 63, 114, 0.3)';
    return 'rgba(255, 255, 255, 0.3)';
});
// Sizes / layout
const sizeClasses = computed(() => {
    if (props.iconOnly) {
        return props.size === 'sm' ? 'w-9 h-9 p-0' : 'w-12 h-12 p-0';
    }
    if (props.type === 'link-color' || props.type === 'link-gray') {
        return 'h-5 px-0 py-0 gap-xs'; // 20px height
    }
    // md: 48px, sm: 36px height, padding 12/16
    if (props.size === 'sm') {
        return 'h-9 px-xl py-sm gap-sm rounded-lg';
    }
    return 'h-12 px-xl py-lg gap-md rounded-xl';
});
const radiusClass = computed(() => {
    if (props.type === 'link-color' || props.type === 'link-gray')
        return 'rounded-none';
    if (props.iconOnly)
        return 'rounded-xl';
    return ''; // size-based radius handled in sizeClasses
});
const textClasses = computed(() => {
    const base = 'font-body font-semibold text-center whitespace-nowrap leading-6 tracking-normal';
    if (props.size === 'sm' && props.type !== 'link-color' && props.type !== 'link-gray') {
        return 'text-[15px] leading-5 font-medium ' + base;
    }
    if (props.type === 'link-color' || props.type === 'link-gray') {
        return 'text-[15px] leading-5 font-medium ' + base;
    }
    return 'text-[17px] ' + base;
});
const iconClasses = computed(() => {
    if (props.type === 'link-color' || props.type === 'link-gray') {
        return 'inline-flex items-center justify-center w-4 h-4 shrink-0';
    }
    if (props.iconOnly)
        return 'inline-flex items-center justify-center shrink-0';
    return 'inline-flex items-center justify-center w-5 h-5 shrink-0';
});
const loadingClasses = computed(() => 'inline-flex items-center justify-center shrink-0');
const buttonClasses = computed(() => {
    const layout = 'inline-flex items-center justify-center select-none whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-fg-brand-secondary focus-visible:ring-offset-2';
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
function handleClick(e) {
    if (isDisabled.value) {
        e.preventDefault();
        return;
    }
    emit('click', e);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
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
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.handleClick) },
    type: (__VLS_ctx.htmlType),
    disabled: (__VLS_ctx.isDisabled),
    ...{ class: (__VLS_ctx.buttonClasses) },
});
if (__VLS_ctx.hasLeadingIcon) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.iconClasses) },
    });
    var __VLS_0 = {};
    /** @type {[typeof PlaceholderIcon, ]} */ ;
    // @ts-ignore
    const __VLS_2 = __VLS_asFunctionalComponent(PlaceholderIcon, new PlaceholderIcon({
        iconColor: (__VLS_ctx.iconColor),
    }));
    const __VLS_3 = __VLS_2({
        iconColor: (__VLS_ctx.iconColor),
    }, ...__VLS_functionalComponentArgsRest(__VLS_2));
}
if (!__VLS_ctx.iconOnly) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.textClasses) },
    });
    var __VLS_5 = {};
    (__VLS_ctx.label);
}
if (__VLS_ctx.hasTrailingIcon && !__VLS_ctx.iconOnly) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.iconClasses) },
    });
    var __VLS_7 = {};
    /** @type {[typeof PlaceholderIcon, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(PlaceholderIcon, new PlaceholderIcon({
        iconColor: (__VLS_ctx.iconColor),
    }));
    const __VLS_10 = __VLS_9({
        iconColor: (__VLS_ctx.iconColor),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
}
if (__VLS_ctx.loading) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.loadingClasses) },
        'aria-hidden': "true",
    });
    /** @type {[typeof LoadingSpinner, ]} */ ;
    // @ts-ignore
    const __VLS_12 = __VLS_asFunctionalComponent(LoadingSpinner, new LoadingSpinner({
        spinnerColor: (__VLS_ctx.iconColor),
        trackColor: (__VLS_ctx.loadingTrackColor),
    }));
    const __VLS_13 = __VLS_12({
        spinnerColor: (__VLS_ctx.iconColor),
        trackColor: (__VLS_ctx.loadingTrackColor),
    }, ...__VLS_functionalComponentArgsRest(__VLS_12));
}
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_6 = __VLS_5, __VLS_8 = __VLS_7;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            PlaceholderIcon: PlaceholderIcon,
            LoadingSpinner: LoadingSpinner,
            isDisabled: isDisabled,
            hasLeadingIcon: hasLeadingIcon,
            hasTrailingIcon: hasTrailingIcon,
            iconColor: iconColor,
            loadingTrackColor: loadingTrackColor,
            textClasses: textClasses,
            iconClasses: iconClasses,
            loadingClasses: loadingClasses,
            buttonClasses: buttonClasses,
            handleClick: handleClick,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
