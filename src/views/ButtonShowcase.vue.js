/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0_0_0.d.ts" />
import { useRouter } from 'vue-router';
import Button from '@/components/Button.vue';
import ShowcaseSection from '@/components/showcase/ShowcaseSection.vue';
import ShowcaseRow from '@/components/showcase/ShowcaseRow.vue';
const router = useRouter();
const goHome = () => router.push({ name: 'Home' });
// Each row groups the variants that share a specific configuration of props.
const primaryDefault = [
    { props: { label: 'Action', type: 'primary', leadingIcon: true, trailingIcon: true } },
    { props: { label: 'Action', type: 'primary', leadingIcon: true } },
    { props: { label: 'Action', type: 'primary' } },
];
const secondaryDefault = [
    {
        props: {
            label: 'Action',
            type: 'secondary',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
    { props: { label: 'Action', type: 'secondary', leadingIcon: true } },
    { props: { label: 'Action', type: 'secondary' } },
];
const tertiaryDefault = [
    {
        props: {
            label: 'Action',
            type: 'tertiary',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
    { props: { label: 'Action', type: 'tertiary', leadingIcon: true } },
    { props: { label: 'Action', type: 'tertiary' } },
];
const destructive = [
    {
        props: {
            label: 'Action',
            type: 'primary',
            state: 'destructive',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
    {
        props: {
            label: 'Button CTA',
            type: 'secondary',
            state: 'destructive',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
    {
        props: {
            label: 'Action',
            type: 'tertiary',
            state: 'destructive',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
];
const linkColor = [
    {
        props: {
            label: 'Action',
            type: 'link-color',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
    { props: { label: 'Action', type: 'link-color', leadingIcon: true } },
];
const linkGray = [
    {
        props: {
            label: 'Action',
            type: 'link-gray',
            leadingIcon: true,
            trailingIcon: true,
        },
    },
    { props: { label: 'Action', type: 'link-gray', leadingIcon: true } },
];
const disabled = [
    { props: { label: 'Action', type: 'primary', leadingIcon: true, trailingIcon: true, disabled: true } },
    { props: { label: 'Action', type: 'secondary', leadingIcon: true, trailingIcon: true, disabled: true } },
    { props: { label: 'Action', type: 'tertiary', leadingIcon: true, trailingIcon: true, disabled: true } },
];
const loading = [
    { props: { label: 'Action', type: 'primary', leadingIcon: true, trailingIcon: true, loading: true } },
    { props: { label: 'Action', type: 'secondary', leadingIcon: true, trailingIcon: true, loading: true } },
    { props: { label: 'Action', type: 'tertiary', leadingIcon: true, trailingIcon: true, loading: true } },
];
const hover = [
    { props: { label: 'Hover me', type: 'primary' } },
    { props: { label: 'Hover me', type: 'secondary' } },
    { props: { label: 'Hover me', type: 'tertiary' } },
];
const iconOnlyDefault = [
    { props: { type: 'primary', iconOnly: true, leadingIcon: true } },
    { props: { type: 'secondary', iconOnly: true, leadingIcon: true } },
    { props: { type: 'tertiary', iconOnly: true, leadingIcon: true } },
];
const iconOnlyDisabled = [
    { props: { type: 'primary', iconOnly: true, leadingIcon: true, disabled: true } },
    { props: { type: 'secondary', iconOnly: true, leadingIcon: true, disabled: true } },
    { props: { type: 'tertiary', iconOnly: true, leadingIcon: true, disabled: true } },
];
const iconOnlyLoading = [
    { props: { type: 'primary', iconOnly: true, leadingIcon: true, loading: true } },
    { props: { type: 'secondary', iconOnly: true, leadingIcon: true, loading: true } },
    { props: { type: 'tertiary', iconOnly: true, leadingIcon: true, loading: true } },
];
const iconOnlyDestructive = [
    { props: { type: 'primary', iconOnly: true, leadingIcon: true, state: 'destructive' } },
    { props: { type: 'secondary', iconOnly: true, leadingIcon: true, state: 'destructive' } },
    { props: { type: 'tertiary', iconOnly: true, leadingIcon: true, state: 'destructive' } },
];
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "min-h-screen bg-bg-secondary p-8" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "max-w-5xl mx-auto space-y-10" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.header, __VLS_intrinsicElements.header)({
    ...{ class: "space-y-2" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.goHome) },
    ...{ class: "text-text-secondary hover:text-text-primary text-sm font-medium flex items-center gap-1" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "text-h2 font-display font-semibold text-text-primary" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "text-text-secondary text-body font-body max-w-2xl" },
});
/** @type {[typeof ShowcaseSection, typeof ShowcaseSection, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(ShowcaseSection, new ShowcaseSection({
    title: "Solid buttons",
    description: "Primary and secondary actions that emphasize a single prominent choice.",
}));
const __VLS_1 = __VLS_0({
    title: "Solid buttons",
    description: "Primary and secondary actions that emphasize a single prominent choice.",
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_2.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "grid grid-cols-1 md:grid-cols-2 gap-6" },
});
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_3 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Type=Primary",
    items: (__VLS_ctx.primaryDefault),
}));
const __VLS_4 = __VLS_3({
    label: "Type=Primary",
    items: (__VLS_ctx.primaryDefault),
}, ...__VLS_functionalComponentArgsRest(__VLS_3));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Type=Secondary",
    items: (__VLS_ctx.secondaryDefault),
}));
const __VLS_7 = __VLS_6({
    label: "Type=Secondary",
    items: (__VLS_ctx.secondaryDefault),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Type=Tertiary",
    items: (__VLS_ctx.tertiaryDefault),
}));
const __VLS_10 = __VLS_9({
    label: "Type=Tertiary",
    items: (__VLS_ctx.tertiaryDefault),
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Destructive",
    items: (__VLS_ctx.destructive),
}));
const __VLS_13 = __VLS_12({
    label: "Destructive",
    items: (__VLS_ctx.destructive),
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
var __VLS_2;
/** @type {[typeof ShowcaseSection, typeof ShowcaseSection, ]} */ ;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(ShowcaseSection, new ShowcaseSection({
    title: "Link buttons",
    description: "Inline, low-emphasis actions for navigation or ancillary tasks.",
}));
const __VLS_16 = __VLS_15({
    title: "Link buttons",
    description: "Inline, low-emphasis actions for navigation or ancillary tasks.",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
__VLS_17.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "grid grid-cols-1 md:grid-cols-2 gap-6" },
});
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_18 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Link color",
    items: (__VLS_ctx.linkColor),
}));
const __VLS_19 = __VLS_18({
    label: "Link color",
    items: (__VLS_ctx.linkColor),
}, ...__VLS_functionalComponentArgsRest(__VLS_18));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Link gray",
    items: (__VLS_ctx.linkGray),
}));
const __VLS_22 = __VLS_21({
    label: "Link gray",
    items: (__VLS_ctx.linkGray),
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
var __VLS_17;
/** @type {[typeof ShowcaseSection, typeof ShowcaseSection, ]} */ ;
// @ts-ignore
const __VLS_24 = __VLS_asFunctionalComponent(ShowcaseSection, new ShowcaseSection({
    title: "States",
    description: "Disabled, loading, and hover / pressed feedback for the three solid types.",
}));
const __VLS_25 = __VLS_24({
    title: "States",
    description: "Disabled, loading, and hover / pressed feedback for the three solid types.",
}, ...__VLS_functionalComponentArgsRest(__VLS_24));
__VLS_26.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "grid grid-cols-1 md:grid-cols-3 gap-6" },
});
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Disabled",
    items: (__VLS_ctx.disabled),
}));
const __VLS_28 = __VLS_27({
    label: "Disabled",
    items: (__VLS_ctx.disabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_30 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Loading",
    items: (__VLS_ctx.loading),
}));
const __VLS_31 = __VLS_30({
    label: "Loading",
    items: (__VLS_ctx.loading),
}, ...__VLS_functionalComponentArgsRest(__VLS_30));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Hover / Press",
    items: (__VLS_ctx.hover),
}));
const __VLS_34 = __VLS_33({
    label: "Hover / Press",
    items: (__VLS_ctx.hover),
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
var __VLS_26;
/** @type {[typeof ShowcaseSection, typeof ShowcaseSection, ]} */ ;
// @ts-ignore
const __VLS_36 = __VLS_asFunctionalComponent(ShowcaseSection, new ShowcaseSection({
    title: "Icon only",
    description: "Square buttons rendered without a label, commonly used in toolbars.",
}));
const __VLS_37 = __VLS_36({
    title: "Icon only",
    description: "Square buttons rendered without a label, commonly used in toolbars.",
}, ...__VLS_functionalComponentArgsRest(__VLS_36));
__VLS_38.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "grid grid-cols-1 md:grid-cols-3 gap-6" },
});
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Default",
    items: (__VLS_ctx.iconOnlyDefault),
}));
const __VLS_40 = __VLS_39({
    label: "Default",
    items: (__VLS_ctx.iconOnlyDefault),
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_42 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Disabled",
    items: (__VLS_ctx.iconOnlyDisabled),
}));
const __VLS_43 = __VLS_42({
    label: "Disabled",
    items: (__VLS_ctx.iconOnlyDisabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_45 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Loading",
    items: (__VLS_ctx.iconOnlyLoading),
}));
const __VLS_46 = __VLS_45({
    label: "Loading",
    items: (__VLS_ctx.iconOnlyLoading),
}, ...__VLS_functionalComponentArgsRest(__VLS_45));
/** @type {[typeof ShowcaseRow, ]} */ ;
// @ts-ignore
const __VLS_48 = __VLS_asFunctionalComponent(ShowcaseRow, new ShowcaseRow({
    label: "Destructive",
    items: (__VLS_ctx.iconOnlyDestructive),
}));
const __VLS_49 = __VLS_48({
    label: "Destructive",
    items: (__VLS_ctx.iconOnlyDestructive),
}, ...__VLS_functionalComponentArgsRest(__VLS_48));
var __VLS_38;
/** @type {[typeof ShowcaseSection, typeof ShowcaseSection, ]} */ ;
// @ts-ignore
const __VLS_51 = __VLS_asFunctionalComponent(ShowcaseSection, new ShowcaseSection({
    title: "Size variants",
    description: "Medium (48px) and small (36px).",
}));
const __VLS_52 = __VLS_51({
    title: "Size variants",
    description: "Medium (48px) and small (36px).",
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
__VLS_53.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "flex flex-wrap items-end gap-6" },
});
/** @type {[typeof Button, ]} */ ;
// @ts-ignore
const __VLS_54 = __VLS_asFunctionalComponent(Button, new Button({
    label: "Medium",
    size: "md",
}));
const __VLS_55 = __VLS_54({
    label: "Medium",
    size: "md",
}, ...__VLS_functionalComponentArgsRest(__VLS_54));
/** @type {[typeof Button, ]} */ ;
// @ts-ignore
const __VLS_57 = __VLS_asFunctionalComponent(Button, new Button({
    label: "Small",
    size: "sm",
}));
const __VLS_58 = __VLS_57({
    label: "Small",
    size: "sm",
}, ...__VLS_functionalComponentArgsRest(__VLS_57));
/** @type {[typeof Button, ]} */ ;
// @ts-ignore
const __VLS_60 = __VLS_asFunctionalComponent(Button, new Button({
    label: "Medium loading",
    size: "md",
    loading: true,
}));
const __VLS_61 = __VLS_60({
    label: "Medium loading",
    size: "md",
    loading: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_60));
/** @type {[typeof Button, ]} */ ;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(Button, new Button({
    label: "Medium disabled",
    size: "md",
    disabled: true,
}));
const __VLS_64 = __VLS_63({
    label: "Medium disabled",
    size: "md",
    disabled: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_63));
var __VLS_53;
/** @type {__VLS_StyleScopedClasses['min-h-screen']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-bg-secondary']} */ ;
/** @type {__VLS_StyleScopedClasses['p-8']} */ ;
/** @type {__VLS_StyleScopedClasses['max-w-5xl']} */ ;
/** @type {__VLS_StyleScopedClasses['mx-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-10']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-text-secondary']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-text-primary']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-h2']} */ ;
/** @type {__VLS_StyleScopedClasses['font-display']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-text-primary']} */ ;
/** @type {__VLS_StyleScopedClasses['text-text-secondary']} */ ;
/** @type {__VLS_StyleScopedClasses['text-body']} */ ;
/** @type {__VLS_StyleScopedClasses['font-body']} */ ;
/** @type {__VLS_StyleScopedClasses['max-w-2xl']} */ ;
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-2']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-2']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-3']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-3']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
/** @type {__VLS_StyleScopedClasses['items-end']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            Button: Button,
            ShowcaseSection: ShowcaseSection,
            ShowcaseRow: ShowcaseRow,
            goHome: goHome,
            primaryDefault: primaryDefault,
            secondaryDefault: secondaryDefault,
            tertiaryDefault: tertiaryDefault,
            destructive: destructive,
            linkColor: linkColor,
            linkGray: linkGray,
            disabled: disabled,
            loading: loading,
            hover: hover,
            iconOnlyDefault: iconOnlyDefault,
            iconOnlyDisabled: iconOnlyDisabled,
            iconOnlyLoading: iconOnlyLoading,
            iconOnlyDestructive: iconOnlyDestructive,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
