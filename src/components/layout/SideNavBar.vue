<template>
    <aside class="fixed top-[60px] left-0 bottom-0 w-sidebar bg-dy-bg z-40 flex flex-col border-r border-transparent">
        <div class="flex-1 overflow-y-auto scrollbar-hide py-2 px-5 pb-20">
            <template v-for="(group, gIndex) in menuGroups" :key="gIndex">
                <!-- 这个div菜单，共3块 -->
                <div class="flex flex-col gap-1 mb-3">
                    <router-link v-for="item in group" :key="item.path" :to="item.path" custom
                        v-slot="{ navigate, isActive }">
                        <div @click="navigate"
                            class="flex items-center w-[128px] h-[40px] px-2 ml-auto mr-auto pl-[16px] rounded-xl cursor-pointer transition-all duration-200 group"
                            :class="[
                                isActive
                                    ? 'bg-[rgba(255,255,255,0.12)] text-white font-medium'
                                    : 'text-[rgba(255,255,255,0.7)] hover:!bg-[rgba(255,255,255,0.12)] hover:text-white'
                            ]">
                            <component :is="item.icon" class="shrink-0 mr-4 transition-colors"
                                :class="isActive ? 'text-white' : 'group-hover:text-white'" />
                            <span class="text-[16px] tracking-wide">{{ item.label }}</span>
                        </div>
                    </router-link>
                </div>
                <!-- 下面这个div是线 -->
                <div v-if="gIndex < menuGroups.length - 1" class="mx-4 my-1 border-b border-[rgba(255,255,255,0.08)]">
                </div>
            </template>
        </div>

        <div class="absolute bottom-0 left-0 w-full px-6 py-4 bg-dy-bg border-[rgba(255,255,255,0.02)] z-10">
            <div class="flex items-center justify-between w-full text-gray-500">

                <div class="cursor-pointer hover:text-white transition-colors p-1" title="设置">
                    <IconSetting size="large" />
                </div>

                <div class="cursor-pointer hover:text-white transition-colors p-1" title="更多">
                    <IconAppCenter size="large" />
                </div>

                <div class="cursor-pointer hover:text-white transition-colors p-1" title="帮助">
                    <IconHelpCircle size="large" />
                </div>

            </div>
        </div>

    </aside>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import {
    IconLikeHeart, IconStar, IconDisc, IconUserAdd, IconUserGroup,
    IconUser, IconLive, IconVideo, IconPlay, IconSetting,
    IconAppCenter, IconHelpCircle
} from '@kousum/semi-icons-vue';

interface MenuItem {
    label: string;
    path: string;
    icon: Component;
}
type MenuGroup = MenuItem[];

const menuGroups: MenuGroup[] = [
    [
        { label: '精选', path: '/selected', icon: IconLikeHeart },
        { label: '推荐', path: '/recommend', icon: IconStar },
        { label: 'AI抖音', path: '/ai', icon: IconDisc },
    ],
    [
        { label: '关注', path: '/follow', icon: IconUserAdd },
        { label: '朋友', path: '/friends', icon: IconUserGroup },
        { label: '我的', path: '/profile', icon: IconUser },
    ],
    [
        { label: '直播', path: '/live', icon: IconLive },
        { label: '放映厅', path: '/cinema', icon: IconVideo },
        { label: '短剧', path: '/drama', icon: IconPlay },
    ]
];
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>