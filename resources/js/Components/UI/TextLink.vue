<script setup>
defineProps({
    href: {
        type: String,
        default: '#'
    },
    label: {
        type: String,
        required: true,
    }
})
</script>

<template>
    <li class="flex items-center mb-4 max-[991px]:mb-3.75">
        <AppLink href="#"
                 class="transition-all duration-300 ease-in-out font-Poppins text-[14px] leading-5 text-[#686e7d] hover:text-[#6c7fd8] mb-0 inline-block break-all tracking-normal font-normal">
            {{ label }}
        </AppLink>
    </li>
</template>
