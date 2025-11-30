<template>
    <main class="flex-1 ml-[172px] mr-[68px] mb-[10px] rounded-xl relative bg-black h-[calc(100%-12px)]">
        <router-view v-slot="{ Component }">
            <component :is="Component" />
        </router-view>
    </main>
</template>

<script setup lang="ts">
</script>