<script setup>
import MegaMenuColumn from "./MegaMenuColumn.vue";

defineProps({
    title: {
        type: String,
        default: "Categories",
    },
    href: {
        type: String,
        default: "javascript:void(0)",
    },
    columns: {
        type: Array,
        default: () => [],
    },
});
</script>

<template>
    <li class="nav-item bb-main-dropdown flex items-center mr-11.25">
        <a
            class="nav-link bb-dropdown-item font-Poppins relative p-0 leading-7 text-[15px] font-medium text-[#3d4750] block tracking-[0.03rem]"
            :href="href"
        >
            {{ title }}
        </a>

        <ul class="mega-menu min-w-full transition-all duration-300 ease-in-out mt-6.25 pl-7.5 absolute top-10 z-16 text-left opacity-[0] invisible left-0 right-auto bg-white border border-solid border-[#eee] flex flex-col rounded-[10px]">
            <li class="m-0 flex items-center">
                <MegaMenuColumn
                    v-for="column in columns"
                    :key="column.title"
                    :title="column.title"
                    :href="column.href"
                    :links="column.links"
                />
            </li>
        </ul>
    </li>
</template>
