<script setup>

import DropdownMenu from "./DropdownMenu.vue";
import MegaMenu from "./MegaMenu.vue";
import MenuItem from "../UI/MenuItem.vue";
import {productsMenus, categoryColumns} from './menus.js'

const pagesMenus = [
    {
        label: "Gallery",
        href: "#",
    },
    {
        label: "About Us",
        href: "#",
    },
]
</script>

<template>
    <div class="bb-main-menu relative flex flex-auto justify-start max-[991px]:hidden"
         id="navbarSupportedContent">
        <ul class="navbar-nav flex flex-wrap flex-row ">
            <MenuItem label="Home" href="#" class="mt-1"/>
            <MegaMenu
                title="Categories"
                href="javascript:void(0)"
                :columns="categoryColumns"
            />
            <li class="nav-item bb-dropdown flex items-center relative mr-11.25">
                <a class="nav-link bb-dropdown-item font-Poppins relative p-0 leading-7 text-[15px] font-medium text-[#3d4750] block tracking-[0.03rem]"
                   href="javascript:void(0)">Products</a>
                <ul class="bb-dropdown-menu min-w-51.25 p-2.5 duration-300 ease-in-out mt-6.25 absolute top-10 z-16 text-leftleft-0 right-auto bg-white border border-solid border-[#eee] flex flex-col rounded-[10px]">
                    <DropdownMenu :items="productsMenus"/>
                </ul>
            </li>

            <li class="nav-item bb-dropdown flex items-center relative mr-11.25">
                <a class="nav-link bb-dropdown-item font-Poppins relative p-0 leading-7 text-[15px] font-medium text-[#3d4750] block tracking-[0.03rem]"
                   href="javascript:void(0)">Pages</a>
                <ul class="bb-dropdown-menu min-w-51.25 p-2.5 duration-300 ease-in-out mt-6.25 absolute top-10 z-16 text-leftleft-0 right-auto bg-white border border-solid border-[#eee] flex flex-col rounded-[10px]">
                    <MenuItem
                        v-for="item in pagesMenus"
                        :key="item.label"
                        :label="item.label"
                        :href="item.href"
                    />
                </ul>
            </li>
        </ul>
    </div>
</template>
