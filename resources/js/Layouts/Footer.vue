<script setup>
import Container from "./Container.vue";
import TextLink from "../Components/UI/TextLink.vue";
import FooterLogo from "../Components/Footer/FooterLogo.vue";
</script>
<template>
    <footer class="bb-footer mt-12.5 max-[1199px]:mt-8.75 bg-[#f8f8fb] text-white">
        <div class="footer-container border-t border-solid border-[#eee]">
            <div class="footer-top py-12.5 max-[1199px]:py-8.75">
                <Container>
                    <div class="flex flex-wrap w-full max-[991px]:-mb-7.5" data-aos="fade-up"
                         data-aos-duration="1000" data-aos-delay="200">
                        <div
                            class="min-[992px]:w-[25%] max-[991px]:w-full w-full px-3 bb-footer-toggle bb-footer-cat">
                            <div class="bb-footer-widget bb-footer-company flex flex-col max-[991px]:mb-6">
                                <FooterLogo/>
                            </div>
                        </div>
                        <div
                            class="min-[992px]:w-[16.66%] max-[991px]:w-full w-full px-3 bb-footer-toggle bb-footer-info">
                            <div class="bb-footer-widget">
                                <h4 class="bb-footer-heading font-quicksand leading-[1.2] text-[18px] font-bold mb-5 text-[#3d4750] tracking-normal relative block w-full pb-3.75 capitalize border-b border-solid border-[#eee] max-[991px]:text-[14px]">
                                    Category</h4>
                                <div class="bb-footer-links bb-footer-dropdown hidden max-[991px]:mb-8.75">
                                    <ul class="align-items-center">
                                        <TextLink label="Dairy & Milk" href="#"/>
                                        <TextLink label="Snack & Spice" href="#"/>
                                        <TextLink label="FastFood" href="#"/>
                                        <TextLink label="Juice & Drinks" href="#"/>
                                        <TextLink label="Bakery" href="#"/>
                                        <TextLink label="Seafood" href="#"/>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div
                            class="min-[992px]:w-[16.66%] max-[991px]:w-full w-full px-3 bb-footer-toggle bb-footer-account">
                            <div class="bb-footer-widget">
                                <h4 class="bb-footer-heading font-quicksand leading-[1.2] text-[18px] font-bold mb-5 text-[#3d4750] tracking-normal relative block w-full pb-3.75 capitalize border-b border-solid border-[#eee] max-[991px]:text-[14px]">
                                    Company</h4>
                                <div class="bb-footer-links bb-footer-dropdown hidden max-[991px]:mb-8.75">
                                    <ul class="align-items-center">
                                        <TextLink label="About us" href="#"/>
                                        <TextLink label="Deliver" href="#"/>
                                        <TextLink label="Legal Notice" href="#"/>
                                        <TextLink label="Terms & Conditions" href="#"/>
                                        <TextLink label="Secure Payment" href="#"/>
                                        <TextLink label="Contact Us" href="#"/>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div
                            class="min-[992px]:w-[16.66%] max-[991px]:w-full w-full px-3 bb-footer-toggle bb-footer-service">
                            <div class="bb-footer-widget">
                                <h4 class="bb-footer-heading font-quicksand leading-[1.2] text-[18px] font-bold mb-5 text-[#3d4750] tracking-normal relative block w-full pb-3.75 capitalize border-b border-solid border-[#eee] max-[991px]:text-[14px]">
                                    Account</h4>
                                <div class="bb-footer-links bb-footer-dropdown hidden max-[991px]:mb-8.75">
                                    <ul class="align-items-center">
                                        <TextLink label="Sign In" href="#"/>
                                        <TextLink label="View Cart" href="#"/>
                                        <TextLink label="Return Policy" href="#"/>
                                        <TextLink label="Become a Vendor" href="#"/>
                                        <TextLink label="Affiliate Program" href="#"/>
                                        <TextLink label="Payments" href="#"/>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div
                            class="min-[992px]:w-[25%] max-[991px]:w-full w-full px-3 bb-footer-toggle bb-footer-cont-social">
                            <div class="bb-footer-contact mb-7.5">
                                <div class="bb-footer-widget">
                                    <h4 class="bb-footer-heading font-quicksand leading-[1.2] text-[18px] font-bold mb-5 text-[#3d4750] tracking-normal relative block w-full pb-3.75 capitalize border-b border-solid border-[#eee] max-[991px]:text-[14px]">
                                        Contact</h4>
                                    <div class="bb-footer-links bb-footer-dropdown hidden max-[991px]:mb-8.75">
                                        <ul class="align-items-center">


                                            <li class="flex items-start mb-4">
                                                <span class="mt-1.25 w-6.25 shrink-0 flex">
                                                    <i class="ri-map-pin-line text-[18px] text-[#6c7fd8]"></i>
                                                </span>
                                                <p class="m-0 font-Poppins text-[14px] text-[#686e7d] font-normal leading-7 tracking-[0.03rem]">
                                                    971 Lajamni, Motavarachha, Surat, Gujarat, Bharat 394101.
                                                </p>
                                            </li>


                                            <li class="flex items-center max-[991px]:mb-3.75 mb-4">
                                                <span class="w-6.25 basis-auto shrink-0">
                                                    <i class="ri-whatsapp-line leading-0 text-[18px] text-[#6c7fd8]"></i>
                                                </span>
                                                <AppLink href="tel:+009876543210"
                                                         class="transition-all duration-300 ease-in-out font-Poppins text-[14px] leading-5 text-[#686e7d] inline-block relative break-all tracking-normal font-normal max-[1399px]:text-[15px] max-[1199px]:text-[14px]">
                                                    +00
                                                    9876543210
                                                </AppLink>
                                            </li>
                                            <li class="flex items-center">
                                                <span class="w-6.25 basis-auto shrink-0">
                                                    <i class="ri-mail-line leading-0 text-[18px] text-[#6c7fd8]"></i>
                                                </span>
                                                <AppLink href="mailto:example@email.com"
                                                         class="transition-all duration-300 ease-in-out font-Poppins text-[14px] leading-5 text-[#686e7d] inline-block relative break-all tracking-normal font-normal max-[1399px]:text-[15px] max-[1199px]:text-[14px]">
                                                    example@email.com
                                                </AppLink>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="bb-footer-social">
                                <div class="bb-footer-widget">
                                    <div class="bb-footer-links bb-footer-dropdown hidden max-[991px]:mb-8.75">
                                        <ul class="align-items-center flex flex-wrap items-center">
                                            <li class="bb-footer-link leading-normal flex items-center pr-1.25">
                                                <AppLink href="javascript:void(0)"
                                                         class="transition-all duration-300 ease-in-out w-7.5 h-7.5 rounded-[5px] bg-[#3d4750] hover:bg-[#6c7fd8] capitalize flex items-center justify-center text-[15px] leading-5 text-[#686e7d] relative break-all font-normal">
                                                    <i
                                                        class="ri-facebook-fill text-[16px] text-white"></i></AppLink>
                                            </li>
                                            <li class="bb-footer-link leading-normal flex items-center pr-1.25">
                                                <AppLink href="javascript:void(0)"
                                                         class="transition-all duration-300 ease-in-out w-7.5 h-7.5 rounded-[5px] bg-[#3d4750] hover:bg-[#6c7fd8] capitalize flex items-center justify-center text-[15px] leading-5 text-[#686e7d] relative break-all font-normal">
                                                    <i
                                                        class="ri-twitter-fill text-[16px] text-white"></i></AppLink>
                                            </li>
                                            <li class="bb-footer-link leading-normal flex items-center pr-1.25">
                                                <AppLink href="javascript:void(0)"
                                                         class="transition-all duration-300 ease-in-out w-7.5 h-7.5 rounded-[5px] bg-[#3d4750] hover:bg-[#6c7fd8] capitalize flex items-center justify-center text-[15px] leading-5 text-[#686e7d] relative break-all font-normal">
                                                    <i
                                                        class="ri-linkedin-fill text-[16px] text-white"></i></AppLink>
                                            </li>
                                            <li class="bb-footer-link leading-normal flex items-center pr-1.25">
                                                <AppLink href="javascript:void(0)"
                                                         class="transition-all duration-300 ease-in-out w-7.5 h-7.5 rounded-[5px] bg-[#3d4750] hover:bg-[#6c7fd8] capitalize flex items-center justify-center text-[15px] leading-5 text-[#686e7d] relative break-all font-normal">
                                                    <i
                                                        class="ri-instagram-line text-[16px] text-white"></i></AppLink>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
            <div class="footer-bottom py-2.5 border-t border-solid border-[#eee] max-[991px]:py-3.75">
                <Container>
                    <div class="flex flex-wrap w-full">
                        <div
                            class="bb-bottom-info w-full flex flex-row items-center justify-between max-[991px]:flex-col px-3">
                            <div class="footer-copy max-[991px]:mb-3.75">
                                <div class="footer-bottom-copy max-[991px]:text-center">
                                    <div
                                        class="bb-copy text-[#686e7d] text-[13px] tracking-[1px] text-center font-normal leading-loose">
                                        Copyright © <span
                                        class="text-[#686e7d] text-[13px] tracking-[1px] text-center font-normal"
                                        id="copyright_year"></span>
                                        <a class="site-name transition-all duration-300 ease-in-out font-medium text-[#6c7fd8] hover:text-[#3d4750] font-Poppins text-[15px] leading-7 tracking-[0.03rem]"
                                           href="#">BlueBerry</a> all rights reserved.
                                    </div>
                                </div>
                            </div>
                            <div class="footer-bottom-right">
                                <div class="footer-bottom-payment flex justify-center">
                                    <div class="payment-link">
                                        <img src="../../images/payment.png" alt="payment" class="max-[360px]:w-full">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </div>
    </footer>
</template>

<style scoped>

</style>
