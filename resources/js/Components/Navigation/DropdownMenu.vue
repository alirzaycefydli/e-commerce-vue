<script setup>
defineProps({
    items: {
        type: Array,
        default: () => [],
    },
});
</script>

<template>
    <template v-for="item in items" :key="item.label">
        <li
            class="bb-mega-dropdown m-0 py-1.25 px-3.75 relative flex items-center"
            :class="{ 'has-children': item.children && item.children.length }"
        >
            <a
                class="bb-mega-item transition-all duration-300 ease-in-out font-Poppins py-1.25 leading-5.5 text-[14px] font-normal text-[#686e7d] hover:text-[#6c7fd8] capitalize tracking-[0.03rem]"
                :href="item.href"
            >
                {{ item.label }}
            </a>

            <ul
                v-if="item.children && item.children.length"
                class="bb-mega-menu transition-all duration-300 ease-in-out min-w-55 p-2.5 mt-6.25 absolute -top-5 left-48.25 z-16 text-left opacity-[0] invisible right-auto bg-white border border-solid border-[#eee] flex flex-col rounded-[10px]"
            >
                <DropdownMenu :items="item.children"/>
            </ul>
        </li>
    </template>
</template>
