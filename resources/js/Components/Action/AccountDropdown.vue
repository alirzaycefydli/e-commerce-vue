<script setup>
import MenuItem from "../UI/MenuItem.vue";
</script>

<template>
    <div class="bb-acc-drop relative">
        <AppLink href="javascript:void(0)"
                 class="bb-header-btn bb-header-user dropdown-toggle bb-user-toggle transition-all duration-300 ease-in-out relative flex w-auto items-center whitespace-nowrap ml-7.5 max-[1199px]:ml-5 max-[767px]:ml-0"
                 title="Account">
            <div class="header-icon relative flex">
                <svg
                    class="svg-icon w-7.5 h-7.5 max-[1199px]:w-6.25 max-[1199px]:h-6.25 max-[991px]:w-5.5 max-[991px]:h-5.5"
                    viewBox="0 0 1024 1024" version="1.1"
                    xmlns="http://www.w3.org/2000/svg">
                    <path class="fill-[#6c7fd8]"
                          d="M512.476 648.247c-170.169 0-308.118-136.411-308.118-304.681 0-168.271 137.949-304.681 308.118-304.681 170.169 0 308.119 136.411 308.119 304.681C820.594 511.837 682.645 648.247 512.476 648.247L512.476 648.247zM512.476 100.186c-135.713 0-246.12 109.178-246.12 243.381 0 134.202 110.407 243.381 246.12 243.381 135.719 0 246.126-109.179 246.126-243.381C758.602 209.364 648.195 100.186 512.476 100.186L512.476 100.186zM935.867 985.115l-26.164 0c-9.648 0-17.779-6.941-19.384-16.35-2.646-15.426-6.277-30.52-11.142-44.95-24.769-87.686-81.337-164.13-159.104-214.266-63.232 35.203-134.235 53.64-207.597 53.64-73.555 0-144.73-18.537-208.084-53.922-78 50.131-134.75 126.68-159.564 214.549 0 0-4.893 18.172-11.795 46.4-2.136 8.723-10.035 14.9-19.112 14.9L88.133 985.116c-9.415 0-16.693-8.214-15.47-17.452C91.698 824.084 181.099 702.474 305.51 637.615c58.682 40.472 129.996 64.267 206.966 64.267 76.799 0 147.968-23.684 206.584-63.991 124.123 64.932 213.281 186.403 232.277 329.772C952.56 976.901 945.287 985.115 935.867 985.115L935.867 985.115z"/>
                </svg>
            </div>
            <div class="bb-btn-desc flex flex-col ml-2.5 max-[1199px]:hidden">
                                                    <span
                                                        class="bb-btn-title font-Poppins transition-all duration-300 ease-in-out text-[12px] leading-none text-[#3d4750] mb-1 tracking-[0.6px] capitalize font-medium whitespace-nowrap">Account</span>
                <span
                    class="bb-btn-stitle font-Poppins transition-all duration-300 ease-in-out text-[14px] leading-4 font-semibold text-[#3d4750]  tracking-[0.03rem] whitespace-nowrap">Login</span>
            </div>
        </AppLink>
        <ul class="bb-dropdown-menu min-w-37.5 transition-all duration-300 ease-in-out absolute top-full right-0 z-16 text-left opacity-[0] invisible pointer-events-none bg-white border border-solid border-[#eee] block rounded-[10px]">
            <MenuItem label="Register" href="#"/>
            <MenuItem label="Checkout" href="#"/>
            <MenuItem label="Login" href="#"/>
            <MenuItem label="My Account" href="#"/>
        </ul>
    </div>
</template>
