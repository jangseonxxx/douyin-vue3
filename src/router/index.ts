import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import type { Component } from 'vue';
import RecommendView from '@/views/RecommendView.vue';

// 简单的 Mock 页面组件，实际开发中替换为 () => import('../views/Home.vue') 等
const MockPage = (): Component => ({});

// 使用 RouteRecordRaw 类型定义路由数组
const routes: Array<RouteRecordRaw> = [
    { path: '/', redirect: '/selected' },
    { path: '/selected', name: 'Selected', component: MockPage() },
    { path: '/recommend', name: 'Recommend', component: RecommendView },
    { path: '/ai', name: 'AI', component: MockPage() },
    { path: '/follow', name: 'Follow', component: MockPage() },
    { path: '/friends', name: 'Friends', component: MockPage() },
    { path: '/profile', name: 'Profile', component: MockPage() },
    { path: '/live', name: 'Live', component: MockPage() },
    { path: '/cinema', name: 'Cinema', component: MockPage() },
    { path: '/drama', name: 'Drama', component: MockPage() },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;