<script setup>
defineProps({
    label: String,
    href: {
        type: String,
        default: '#'
    }
})
</script>

<template>
    <AppLink
        :href="href"
        class="transition-all duration-300 ease-in-out font-Poppins text-[14px] text-[#686e7d] hover:text-[#6c7fd8]"
    >
        {{ label }}
    </AppLink>
</template>
