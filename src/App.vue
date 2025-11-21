<template>
    <div class="h-screen bg-[#161823] text-white font-sans selection:bg-[#FE2C55] selection:text-white">
        <TopNavBar />
        <div class="flex pt-[60px] h-screen overflow-hidden">
            <SideNavBar />
            <MainContent />
        </div>
    </div>
</template>

<script setup lang="ts">
import TopNavBar from './components/layout/TopNavBar.vue';
import SideNavBar from './components/layout/SideNavBar.vue';
import MainContent from './components/layout/MainContent.vue';
</script>

<style>
/* 全局样式修复，确保 html/body 也是深色 */
html,
body {
    background-color: #161823;
    margin: 0;
    padding: 0;
}
</style>