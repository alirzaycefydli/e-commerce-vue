<script setup>
defineProps({
    path: {
        type: String,
        default: '/',
    }
});
</script>

<template>
    <div class="cols bb-logo-detail flex max-[767px]:justify-between">
        <div class="header-logo flex items-center max-[575px]:justify-center">
            <AppLink :href="path">
                <img src="../../../images/logo.png" alt="logo"
                     class="light w-31.25 max-[991px]:w-28.75 block">
                <img src="../../../images/logo-dark.png" alt="logo"
                     class="dark w-31.25 max-[991px]:w-28.75 hidden">
            </AppLink>
        </div>
    </div>
</template>
