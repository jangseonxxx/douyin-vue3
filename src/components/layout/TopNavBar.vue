<template>
    <header
        class="fixed top-0 left-7 right-0 h-[60px] min-w-[1000px] px-4 flex items-center justify-between z-50 bg-[#161823] border-[rgba(255,255,255,0.05)]">
        <div class="flex items-center gap-1 min-w-[150px] cursor-pointer">

            <IconTiktokLogo size="extra-large" class="text-white" style="font-size: 32px;" />

            <span class="text-2xl font-bold tracking-tighter">抖音</span>

        </div>

        <div class="flex-1 flex justify-center px-8">
            <div
                class="group flex items-center w-full max-w-[600px] h-[40px] 
                bg-[rgba(255,255,255,0.1)] rounded-[12px] border border-[rgba(255,255,255,0.16)]
                hover:border-white 
                overflow-hidden relative">
                <input type="text" placeholder="搜索你感兴趣的内容"
                    class="flex-1 outline-none text-[rgba(255,255,255,.75)] px-5
                    caret-[#FE2C55]
                    group-hover:bg-dy-bg
                    group-focus-within:bg-dy-bg group-focus-within:text-[rgba(255,255,255,.75)]" />
                <div class="flex items-center h-[24px]">
                    <div class="w-[1px] h-4 bg-[rgba(255,255,255,0.16)] mx-1"></div>
                </div>
                <button
                    class="px-4 h-full flex items-center gap-1 text-white cursor-pointer 
                    group-hover:bg-white group-hover:text-[rgba(255,255,255,0.2)]
                    
                    group-focus-within:text-dy-bg">
                    <IconSearch size="large" style="font-weight: 700;" />
                    <span class="text-[15px]">搜索</span>
                </button>
            </div>
        </div>

        <div class="flex items-center gap-1 sm:gap-4">
            <div v-for="item in menuItems" :key="item.label"
                class="relative flex flex-col items-center justify-center gap-[2px] min-w-[44px] cursor-pointer text-[rgba(255,255,255,0.7)] hover:text-white transition-colors">
                <component :is="item.icon" size="large" class="mb-[2px]" />
                <span class="text-[10px] sm:text-[12px] leading-none transform scale-90 origin-top">{{ item.label
                }}</span>

                <div v-if="item.badge === 'NEW'"
                    class="absolute -top-1 -right-2 bg-[#FE2C55] text-white text-[8px] px-[3px] rounded-[2px] font-bold scale-90 leading-tight">
                    NEW
                </div>
                <div v-if="item.badge === 'DOT'"
                    class="absolute top-0 right-0 w-2 h-2 bg-[#FE2C55] rounded-full border border-[#161823]"></div>
            </div>

            <button
                class="ml-4 flex items-center gap-1 bg-[#FE2C55] hover:bg-[#ea264d] text-white px-5 py-[7px] rounded-full transition-colors font-medium text-[15px]">
                <IconUser size="small" />
                <span>登录</span>
            </button>

        </div>
    </header>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import {
    IconSearch, IconDownload, IconBell, IconComment,
    IconStar, IconPlusCircle, IconUser, IconTiktokLogo
} from '@kousum/semi-icons-vue';

// 定义接口
interface TopMenuItem {
    label: string;
    icon: Component;
    badge: 'NEW' | 'DOT' | null; // 使用联合类型限制 badge 的值
}

const menuItems: TopMenuItem[] = [
    { label: '充钻石', icon: IconTiktokLogo, badge: null },
    { label: '客户端', icon: IconDownload, badge: 'NEW' },
    { label: '壁纸', icon: IconStar, badge: null },
    { label: '通知', icon: IconBell, badge: null },
    { label: '私信', icon: IconComment, badge: null },
    { label: '投稿', icon: IconPlusCircle, badge: 'DOT' },
];
</script>