import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import type { Component } from 'vue';
import RecommendView from '@/views/RecommendView.vue';

// 简单的 Mock 页面组件，实际开发中请替换为 () => import('../views/Home.vue') 等
const MockPage = (name: string): Component => ({
    template: `<div class="flex h-full items-center justify-center text-2xl text-gray-500">当前页面: ${name}</div>`
});

// 使用 RouteRecordRaw 类型定义路由数组
const routes: Array<RouteRecordRaw> = [
    { path: '/', redirect: '/selected' },
    { path: '/selected', name: 'Selected', component: MockPage('精选') },
    { path: '/recommend', name: 'Recommend', component: RecommendView },
    { path: '/ai', name: 'AI', component: MockPage('AI抖音') },
    { path: '/follow', name: 'Follow', component: MockPage('关注') },
    { path: '/friends', name: 'Friends', component: MockPage('朋友') },
    { path: '/profile', name: 'Profile', component: MockPage('我的') },
    { path: '/live', name: 'Live', component: MockPage('直播') },
    { path: '/cinema', name: 'Cinema', component: MockPage('放映厅') },
    { path: '/drama', name: 'Drama', component: MockPage('短剧') },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;