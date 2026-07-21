<script setup>
import MenuLink from "../UI/MenuLink.vue";

defineProps({
    title: {
        type: String,
        required: true,
    },
    href: {
        type: String,
        default: "javascript:void(0)",
    },
    links: {
        type: Array,
        default: () => [],
    },
});
</script>

<template>
    <ul class="mega-block w-[calc(25%-30px)] mr-7.5 py-3.75">
        <li class="menu_title border-b border-solid border-[#eee] mb-2.5 pb-1.25 flex items-center leading-7">
            <a
                :href="href"
                class="transition-all duration-300 ease-in-out font-Poppins h-auto text-[#6c7fd8] text-[15px] font-medium tracking-[0.03rem] block py-2.5 leading-5.5 capitalize"
            >
                {{ title }}
            </a>
        </li>
        <li v-for="link in links">
            <MenuLink
                :label="link.label"
                :href="link.href"
            />
        </li>
    </ul>
</template>
