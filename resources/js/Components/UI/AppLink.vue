<script setup>
defineProps({
    href: {
        type: String,
        default: '#'
    }
})
</script>

<template>
    <Link
        :href="href"
        v-bind="$attrs"
    >
        <slot/>
    </Link>
</template>
