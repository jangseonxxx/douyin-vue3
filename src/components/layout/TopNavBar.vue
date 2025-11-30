<template>
    <header
        class="fixed top-0 left-7 right-0 h-[60px] min-w-[1000px] flex items-center justify-between z-50 bg-[#161823] border-[rgba(255,255,255,0.05)]">
        <!-- 左侧 -->
        <div class="flex items-center gap-1 min-w-[150px] cursor-pointer">

            <IconTiktokLogo size="extra-large" class="text-white" style="font-size: 32px;" />

            <span class="text-[22px]">抖音</span>

        </div>
        <!-- 中间容器 -->
        <div class="flex-1 flex justify-center ml-50">
            <!-- 弹层 传参要在h渲染的地方传,不是这里.因为触发方式有hover和focus,但是trigger只能写一个,所以选自定义.-->
            <Popover wrapperClassName="sousuo-pop-wrapper" :content="content" trigger="custom" :visible="visible"
                position="bottom">
                <!-- 真正的搜索框 -->
                <div ref="searchRef" class="group flex items-center w-full max-w-[600px] min-w-[400px] h-[40px]
                  bg-[rgba(255,255,255,0.1)] rounded-[12px] border border-[rgba(255,255,255,0.16)]
                  hover:border-white hover:border-2 hover:bg-dy-bg
                  focus-within:border-white focus-within:border-2 focus-within:bg-dy-bg"
                    @mouseenter="showSousuo('hover')" @mouseleave="hideSousuo">
                    <!-- 输入框 -->
                    <div class="flex-1 group-focus-within:text-[rgba(255,255,255,.75)]">
                        <input type="text" placeholder="搜索你感兴趣的内容" ref="inputRef" v-model="inputText"
                            class="w-full outline-none text-[rgba(255,255,255,.75)] px-5 caret-[#FE2C55]"
                            @focus="showSousuo('focus')" @blur="hideSousuo" @keydown.enter="Search"/>
                    </div>
                    <!-- 搜索按钮 -->
                    <button class="pr-4 h-full flex items-center gap-1 text-white cursor-pointer rounded-r-[9px]
                    group-hover:bg-white group-hover:text-dy-bg
                    group-focus-within:text-dy-bg group-focus-within:bg-white "
                    @click="Search">
                        <!-- 线 -->
                        <div class="w-[1px] h-4 bg-[rgba(255,255,255,0.16)] mr-5"></div>
                        <!-- 放大镜图标 -->
                        <IconSearch size="large" style="font-weight: 700;" />
                        <span class="text-[16px]">搜索</span>
                    </button>
                </div>
            </Popover>
        </div>

        <!-- 右侧 -->
        <div class="flex items-center">
            <div v-for="item in menuItems" :key="item.label"
                class="relative flex flex-col items-center justify-center gap-[2px] min-w-[44px] cursor-pointer text-[rgba(255,255,255,0.7)] hover:text-white">
                <component :is="item.icon" size="large" class="mb-[5px]" />
                <span class="text-[10px] sm:text-[12px] leading-none transform scale-90 origin-top">{{
                    item.label }}</span>
                <div v-if="item.badge === 'NEW'"
                    class="absolute -top-2 -right-2 bg-[#FE2C55] text-white text-[10px] px-[5px] rounded-full font-bold">
                    NEW
                </div>
                <div v-if="item.badge === 'DOT'" class="absolute top-0 right-0 w-2 h-2 bg-[#FE2C55] rounded-full"></div>
            </div>
            <!-- 登录按钮 -->
            <button
                class="ml-4 flex items-center gap-1 bg-[#FE2C55] hover:bg-[#ea264d] text-white px-5 py-[7px] rounded-full text-[15px] min-w-[90px]">
                <IconUser size="small" />
                <span>登录</span>
            </button>
        </div>
    </header>
</template>

<script setup lang="ts">
import { h, ref, type Component } from 'vue';
import {
    IconSearch, IconDownload, IconBell, IconComment,
    IconStar, IconPlusCircle, IconUser, IconTiktokLogo
} from '@kousum/semi-icons-vue';
import { Popover } from '@kousum/semi-ui-vue';
import PopoverContent from "@/components/layout/PopoverContent.vue";   // ← 引入内容组件
import { ToolType } from '@/enum';
import { useVideoStore } from '@/stores/videoStore';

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

//搜索框的弹出层相关
const visible = ref(false)//控制搜索页的展示
const searchRef = ref<HTMLElement | null>(null);//存储搜索框这个dom元素
const inputRef = ref<HTMLElement | null>(null)//存储input框这个dom元素
const searchWidth = ref(0)//存搜索框的宽度,为了给弹出层用
const content = ref()
const timeID = ref()//存储定时器的id
const inputText = ref('')//双向绑定搜索框的内容

const hideSousuo = () => {
    //如果聚焦在input上:移开鼠标不隐藏
    if (inputRef.value && document.activeElement === inputRef.value) {
        return
    }
    visible.value = false
    clearTimeout(timeID.value)
}
const showSousuo = (method: string) => {
    if (searchRef.value) {
        searchWidth.value = searchRef.value.offsetWidth;//实时计算搜索框的宽度
        content.value = h(PopoverContent, { toolType: ToolType.SouSuo, width: searchWidth.value })//第二个参数是给第一个弹层组件传参.
    }
    if (method === 'hover') {
        timeID.value = setTimeout(() => {
            visible.value = true
        }, 1000)
    } else {
        clearTimeout(timeID.value)//聚焦时,hover也被触发了,要把它的定时器关了
        visible.value = true
    }
}
const store=useVideoStore()
const Search=()=>{
    if(inputText.value==='') return
    //曾经搜索过
    const index=store.searchRecord.findIndex(item=>item===inputText.value)
    if(index!==-1){
        store.searchRecord.splice(index, 1)
    }
    store.searchRecord.unshift(inputText.value)
    inputText.value=''
}

</script>
<style>
/* 找到 Popover 的 slot 包裹容器,由inlineblock改为block,不然后面的布局会错.
且只能写在这,不能写在行内样式里,因为这个类是popover的wrapperClassName,而不是普通的class,这个类会给popover里面自动包裹的一层也加上这个类,让他从inline-block变为block
如果在行内样式加这两行,就只是作用在popover根元素而不是真正的包裹容器上*/
.sousuo-pop-wrapper {
    display: flex !important;
    width: 100% !important;
    justify-content: center
}
</style>