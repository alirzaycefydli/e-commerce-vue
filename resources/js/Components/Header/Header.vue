<script setup>
import Container from "../../Layouts/Container.vue";
import HeaderSearch from "./HeaderSearch.vue";
import HeaderAction from "./HeaderAction.vue";
import HeaderLogo from "./HeaderLogo.vue";
import MainNavigation from "../Navigation/MainNavigation.vue";
</script>

<template>
    <header class="bb-header relative z-5 border-b border-solid border-[#eee]">
        <div class="bottom-header py-5 max-[991px]:py-3.75">
            <Container>
                <div class="flex flex-wrap w-full">
                    <div class="w-full px-3">
                        <div class="inner-bottom-header flex justify-between max-[767px]:flex-col">
                            <HeaderLogo/>
                            <HeaderSearch/>
                            <HeaderAction/>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
        <div class="bb-main-menu-desk bg-white py-1.25 border-t border-solid border-[#eee] max-[991px]:hidden">
            <Container>
                <div class="flex flex-wrap w-full">
                    <div class="w-full px-3">
                        <div class="bb-inner-menu-desk flex max-[1199px]:relative max-[991px]:justify-between">
                            <AppLink href="javascript:void(0)"
                               class="bb-header-btn bb-sidebar-toggle bb-category-toggle transition-all duration-300 ease-in-out h-11.25 w-11.25 mr-7.5 p-2 flex items-center justify-center bg-white border border-solid border-[#eee] rounded-[10px] relative max-[767px]:m-0 max-[575px]:hidden">
                                <svg class="svg-icon w-6.25 h-6.25" viewBox="0 0 1024 1024" version="1.1"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path class="fill-[#6c7fd8]"
                                          d="M384 928H192a96 96 0 0 1-96-96V640a96 96 0 0 1 96-96h192a96 96 0 0 1 96 96v192a96 96 0 0 1-96 96zM192 608a32 32 0 0 0-32 32v192a32 32 0 0 0 32 32h192a32 32 0 0 0 32-32V640a32 32 0 0 0-32-32H192zM784 928H640a96 96 0 0 1-96-96V640a96 96 0 0 1 96-96h192a96 96 0 0 1 96 96v144a32 32 0 0 1-64 0V640a32 32 0 0 0-32-32H640a32 32 0 0 0-32 32v192a32 32 0 0 0 32 32h144a32 32 0 0 1 0 64zM384 480H192a96 96 0 0 1-96-96V192a96 96 0 0 1 96-96h192a96 96 0 0 1 96 96v192a96 96 0 0 1-96 96zM192 160a32 32 0 0 0-32 32v192a32 32 0 0 0 32 32h192a32 32 0 0 0 32-32V192a32 32 0 0 0-32-32H192zM832 480H640a96 96 0 0 1-96-96V192a96 96 0 0 1 96-96h192a96 96 0 0 1 96 96v192a96 96 0 0 1-96 96zM640 160a32 32 0 0 0-32 32v192a32 32 0 0 0 32 32h192a32 32 0 0 0 32-32V192a32 32 0 0 0-32-32H640z"/>
                                </svg>
                            </AppLink>
                            <button class="navbar-toggler shadow-none hidden" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                                    aria-expanded="false" aria-label="Toggle navigation">
                                <i class="ri-menu-2-line"></i>
                            </button>
                            <MainNavigation/>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    </header>
</template>

<style scoped>

</style>
