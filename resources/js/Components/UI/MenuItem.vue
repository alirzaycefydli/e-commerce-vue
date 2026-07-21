<script setup>
import MenuLink from "./MenuLink.vue";

defineProps({
    label: {
        type: String,
        required: true,
    },
    href: {
        type: String,
        default: "#",
    },
});
</script>

<template>
    <li class="m-0 py-1.25 px-3.75">
        <MenuLink :label="label" :href="href"/>
    </li>
</template>
