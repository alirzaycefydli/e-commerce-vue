<script setup>
import Header from "../Components/Header/Header.vue";
import Footer from "./Footer.vue";
</script>

<template>
    <Header/>
    <main>
        <slot/>
    </main>
    <Footer/>
</template>
