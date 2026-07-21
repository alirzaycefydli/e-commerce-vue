<script setup>

</script>

<template>
    <div class="cols flex justify-center">
        <div
            class="header-search w-150 max-[1399px]:w-125 max-[1199px]:w-100 max-[991px]:w-full max-[991px]:min-w-75 max-[767px]:py-3.75 max-[480px]:min-w-auto">
            <form
                class="bb-btn-group-form flex relative max-[991px]:ml-5 max-[767px]:m-0"
                action="#">
                <input
                    class="form-control bb-search-bar bg-white block w-full min-h-11.25 h-12 py-2.5 pr-2.5 pl-40 max-[991px]:min-h-10 max-[991px]:h-10 max-[991px]:p-2.5 text-[14px] font-normal leading-none text-[#777] rounded-[10px] border border-solid border-[#eee] tracking-[0.5px]"
                    placeholder="Search products..." type="text">
                <button
                    class="submit absolute top-0 left-auto right-0 flex items-center justify-center w-11.25 h-full bg-transparent text-[#555] text-[16px] rounded-none outline-0 border-0 padding-[0]"
                    type="submit">
                    <i class="ri-search-line text-[18px] leading-3 text-[#555]"></i>
                </button>
            </form>
        </div>
    </div>
</template>
