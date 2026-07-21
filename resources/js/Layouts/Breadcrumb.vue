<script setup>

import Container from "./Container.vue";
</script>

<template>
    <section class="section-breadcrumb mb-12.5 max-[1199px]:mb-8.75 border-b border-solid border-[#eee] bg-[#f8f8fb]">
        <Container>
            <div class="flex flex-wrap w-full">
                <div class="w-full px-3">
                    <div class="flex flex-wrap w-full bb-breadcrumb-inner m-0 py-5 items-center">
                        <div class="min-[768px]:w-[50%] min-[576px]:w-full w-full px-3">
                            <h2 class="bb-breadcrumb-title font-quicksand tracking-[0.03rem] leading-[1.2] text-[16px] font-bold text-[#3d4750] max-[767px]:text-center max-[767px]:mb-2.5">
                                wishlist</h2>
                        </div>
                        <div class="min-[768px]:w-[50%] min-[576px]:w-full w-full px-3">
                            <ul class="bb-breadcrumb-list -mx-1.25 flex justify-end max-[767px]:justify-center">
                                <li class="bb-breadcrumb-item text-[14px] font-normal px-1.25">
                                    <AppLink href="#"
                                             class="font-Poppins text-[14px] leading-7 tracking-[0.03rem] font-semibold text-[#686e7d]">
                                        Home
                                    </AppLink>
                                </li>
                                <li class="text-[14px] font-normal px-1.25"><i
                                    class="ri-arrow-right-double-fill text-[14px] font-semibold leading-7"></i></li>
                                <li class="bb-breadcrumb-item font-Poppins text-[#686e7d] text-[14px] leading-7 font-normal tracking-[0.03rem] px-1.25 active">
                                    wishlist
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    </section>
</template>

<style scoped>

</style>
