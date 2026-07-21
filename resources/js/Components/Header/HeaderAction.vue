<script setup>

import AccountDropdown from "../Action/AccountDropdown.vue";
import CartButton from "../Action/CartButton.vue";
import WishlistButton from "../Action/WishlistButton.vue";
</script>

<template>
    <div class="cols bb-icons flex justify-center">
        <div class="bb-flex-justify max-[575px]:flex max-[575px]:justify-between">
            <div class="bb-header-buttons h-full flex justify-end items-center">
                <AccountDropdown/>
                <WishlistButton/>
                <CartButton/>
                <!--     Navigation Toggle Button for mobile           -->
                <AppLink href="javascript:void(0)"
                   class="bb-toggle-menu hidden max-[991px]:flex max-[991px]:ml-5">
                    <div class="header-icon">
                        <i class="ri-menu-3-fill text-[22px] text-[#6c7fd8]"></i>
                    </div>
                </AppLink>
            </div>
        </div>
    </div>
</template>
