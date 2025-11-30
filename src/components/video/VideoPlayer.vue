<template>
    <div class="flex h-full">
        <div ref="containerRef"
            :class="videoStore.showComment ? 'w-[70%] transition-all duration-200 min-w-[870px]' : 'w-full transition-all duration-200'"
            class="relative h-full group" @mousemove="handleMouseMove" @mouseleave="showControls = false">
            <!-- 背景层:模糊处理 -->
            <div v-if="props.videoData.poster" class="absolute inset-0 bg-cover blur-2xl" :style="{
                backgroundImage: `url(${props.videoData.poster})`,
            }">
            </div>
            <!-- 播放器层:这里 xgplayer 会被挂载进来.背景设为透明,才能看到背景层div -->
            <div ref="playerRef" class="w-full h-full" style="background-color: transparent !important;"></div>
            <!-- 当视频暂停（非播放状态）时显示暂停符号：如果不加 pointer-events-none，这个暂停符号会挡住下面的视频元素，导致点击事件根本到不了 video 容器。 -->
            <!-- pointer-events-none意思是：鼠标事件穿透它,自己(这个暂停图标)不响应任何点击、hover、mousemove 等事件.后面的元素（视频容器）仍然能收到点击事件 -->
            <div v-if="!isPlaying && !isBuffering"
                class="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <IconPlay class="text-white/80 opacity-80"
                    style="font-size: 80px; filter: drop-shadow(0 0 10px rgba(0,0,0,0.5));" />
            </div>
            <!-- 让用户点任意地方都能播放/暂停： -->
            <div v-if="isActive" class="absolute inset-0 z-40" @click="togglePlay"></div>
            <!-- 右侧功能栏-->
            <div class="absolute right-4 bottom-[100px] z-40 flex flex-col gap-6">
                <!-- 作者的头像 -->
                <div class="relative cursor-pointer">
                    <div class="w-12 h-12 relative">
                        <img :src="videoData.avator" class="rounded-full object-cover" />
                        <IconPlusCircle class="absolute left-1/2 -translate-x-1/2 -bottom-[6px] text-dy-red">
                        </IconPlusCircle>
                    </div>
                </div>
                <!-- （点赞,评论,收藏,转发,听抖音） -->
                <Popover :content="dianzanContent" position="left" :show-arrow="true" :getPopupContainer=getPopupContainer
                    :style="{ backgroundColor: 'var(--color-dy-card)' }">
                    <div class="flex flex-col items-center cursor-pointer">
                        <IconLikeHeart size="extra-large" :class="videoData.isLiked ? 'text-dy-red' : 'text-white'" />
                        <span class="text-white text-xs mt-1">{{ videoData.likes }}</span>
                    </div>
                </Popover>
                <Popover :content="pinglunContent" position="left" :show-arrow="true" :getPopupContainer=getPopupContainer
                    :style="{ backgroundColor: 'var(--color-dy-card)' }">
                    <div class="flex flex-col items-center cursor-pointer group/action" @click="showComment">
                        <IconComment size="extra-large" class="text-white" />
                        <span class="text-white text-xs mt-1">{{ videoData.comments }}</span>
                    </div>
                </Popover>
                <Popover :content="shoucangContent" position="left" :getPopupContainer=getPopupContainer>
                    <div class="flex flex-col items-center cursor-pointer">
                        <IconStar size="extra-large" class="text-white" />
                        <span class="text-white text-xs mt-1">{{ videoData.collect }}</span>
                    </div>
                </Popover>
                <Popover :content="fenxiangContent" position="left" :show-arrow="true" :getPopupContainer=getPopupContainer
                    :style="{ backgroundColor: 'var(--color-dy-card)' }">
                    <div class="flex flex-col items-center cursor-pointer">
                        <IconForward size="extra-large" class="text-white" />
                        <span class="text-white text-xs mt-1">{{videoData.shares}}</span>
                    </div>
                </Popover>
                <Popover :content="tingContent" position="left" :show-arrow="true" :getPopupContainer=getPopupContainer
                    :style="{ backgroundColor: 'var(--color-dy-card)' }">
                    <div class="flex flex-col items-center cursor-pointer">
                        <IconCustomerSupport size="extra-large" class="text-white" />
                        <span class="text-white text-xs mt-1">听抖音</span>
                    </div>
                </Popover>
            </div>
            <!-- 底部信息栏 视频和作者的基本信息-->
            <div class="absolute bottom-18 left-0 right-0 z-40 flex flex-col justify-end pb-2 px-4 max-w-[30%]">
                <div class="text-white text-[18px] font-bold mb-1 drop-shadow-md cursor-pointer">@{{ videoData.author }}
                </div>
                <div class="text-white/90 text-[15px] leading-snug drop-shadow-md line-clamp-2">
                    {{ videoData.title }}
                    <span class="text-[rgba(250,216,21,1)] ml-2 cursor-pointer">{{ videoData.description }}</span>
                </div>
            </div>
            <!--控制栏 -->
            <div class="absolute bottom-0 left-0 right-0 z-40 flex flex-col justify-end pb-2 px-4"
                :class="showControls ? 'opacity-100' : 'opacity-50'">
                <!-- 进度条:mousedown用于拖拽进度条,点击进度条;mousemove用于hover时获取时间,为什么不是mouseenter?因为鼠标移动时要实时的获取时间-->
                <div ref="progressBarRef"
                    class="group/progress relative w-full cursor-pointer flex items-center z-40 pb-[8px] no-swiping"
                    @mousedown.stop="handleDragStart" @mousemove="handleProgressHover" @mouseleave="hoverTime = null">
                    <!-- 这里显示 hover 时间 -->
                    <div class="absolute -top-5 text-white text-xs opacity-0 group-hover/progress:opacity-100 transition"
                        v-if="hoverTime" :style="{ left: hoverX + 'px' }">
                        {{ formatTime(hoverTime) }}
                    </div>
                    <!-- 整个完整的进度条 相当于进度条背景 -->
                    <div class="relative w-full h-1 bg-white/20 rounded-full">
                        <!-- 缓冲进度条 -->
                        <div class="absolute left-0 top-0 h-full bg-white/40 rounded-full"
                            :style="{ width: bufferedPercentage + '%' }"></div>
                        <!-- 播放进度条 -->
                        <div class="absolute left-0 top-0 h-full bg-white/90" :style="{ width: uiPercentage + '%' }">
                        </div>
                        <!-- 小球 -->
                        <div class="absolute top-1/2 -translate-y-1/2 h-3 w-3 bg-white rounded-full transform -translate-x-1/2 scale-0 group-hover/progress:scale-100"
                            :class="{ '!scale-100': isDragging }" :style="{
                                left: uiPercentage + '%',
                                boxShadow: '0 0 5px 5px rgba(255,255,255,0.5)'
                            }">
                        </div>
                    </div>
                </div>
                <!-- 进度条下面区域 -->
                <div class="flex items-center justify-between h-10 relative z-40">
                    <!-- 左下角组件区域 -->
                    <div class="flex items-center gap-3 flex-1">
                        <!-- 播放暂停按钮 -->
                        <button @click.stop="togglePlay" class="text-white cursor-pointer">
                            <component :is="isPlaying ? IconPause : IconPlay" style="font-size: 24px;" />
                        </button>
                        <!-- 时间区域:当前进度/视频时长 -->
                        <div class="text-[15px] text-white">
                            {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
                        </div>
                        <!-- 弹幕发送框 -->
                        <div
                            class="flex-1 max-w-[280px] h-9 bg-white/10 rounded-[12px] flex items-center px-3 cursor-text ml-2">
                            <!-- 两个弹字 -->
                            <div class="flex items-center gap-3 mr-4">
                                <!-- 第一个弹 -->
                                <div class="relative cursor-pointer hover:opacity-80">
                                    <span class="text-white/90 font-bold text-[15px] font-sans ">弹</span>
                                    <div
                                        class="absolute -bottom-0.5 -right-1.5 bg-dy-red rounded-full w-3 h-3 flex items-center justify-center border-[1.5px] border-[#333] shadow-sm">
                                        <!-- SVG 在页面上的显示尺寸是 6×6 -->
                                        <svg width="6" height="6" viewBox="0 0 48 48" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10 24L20 34L38 16" stroke="white" stroke-width="10"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                                <!-- 第二个弹 -->
                                <div class="relative cursor-pointer hover:opacity-80">
                                    <span class="text-white/90 font-bold text-[15px] font-sans">弹</span>
                                    <div
                                        class="absolute -bottom-0.5 -right-1.5 bg-[#555] rounded-full w-3 h-3 flex items-center justify-center border-[1.5px] border-[#333] shadow-sm">
                                        <svg width="8" height="8" viewBox="0 0 24 24" fill="white"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84a.484.484 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.488.488 0 0 0-.59.22L2.05 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.27.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <!-- 线 -->
                            <div class="h-3 border-l border-[rgba(255,255,255,0.7)]"></div>
                            <!-- 发弹幕的框 -->
                            <input type="text" placeholder="发一条友好的弹幕吧"
                                class="outline-none flex-1 text-white/90 text-[13px] placeholder-white/50 h-full ml-[12px]" />
                            <IconEmoji class="text-white/70 hover:text-white cursor-pointer ml-2" />
                        </div>
                    </div>
                    <!-- 右下角组件区域 -->
                    <div class="flex items-center gap-4 text-white/90">
                        <!-- 连播 -->
                        <Popover :content="lianboContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="flex items-center gap-1.5 cursor-pointer group/lianbo relative"
                                @click="toggleState('isAutoPlay')">
                                <!-- 切换组件的胶囊外框 transition-colors duration-200颜色变化时加200ms的动画-->
                                <div class="w-8 h-4 rounded-full relative transition-colors duration-200"
                                    :class="states.isAutoPlay ? 'bg-dy-red' : 'bg-white/20'">
                                    <!-- 切换组件的圈圈 translate-x-4而不是8，因为圈圈占了3，加上左边有0.5，所以移动4后，就是7.5了，正好右边也剩下0.5-->
                                    <div class="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200"
                                        :class="states.isAutoPlay ? 'translate-x-4' : 'translate-x-0'"></div>
                                </div>
                                <span class="text-[12px] font-medium">连播</span>
                            </div>
                        </Popover>
                        <!-- 清屏 -->
                        <Popover :content="qingpingContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="flex items-center gap-1.5 cursor-pointer group/qingping relative"
                                @click="toggleState('isClearScreen')">
                                <!-- 切换组件的胶囊外框 transition-colors duration-200颜色变化时加200ms的动画-->
                                <div class="w-8 h-4 rounded-full relative transition-colors duration-200"
                                    :class="states.isClearScreen ? 'bg-dy-red' : 'bg-white/20'">
                                    <!-- 切换组件的圈圈 translate-x-4而不是8，因为圈圈占了3，加上左边有0.5，所以移动4后，就是7.5了，正好右边也剩下0.5-->
                                    <div class="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200"
                                        :class="states.isClearScreen ? 'translate-x-4' : 'translate-x-0'"></div>
                                </div>
                                <span class="text-[12px] font-medium">清屏</span>
                            </div>
                        </Popover>
                        <!-- 智能 -->
                        <Popover :content="zhinengContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="flex items-center cursor-pointer group/zhineng relative">
                                <span class="text-[12px] font-medium">智能</span>
                            </div>
                        </Popover>
                        <!-- 倍速-->
                        <Popover :content="beisuContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="flex group/beisu relative">
                                <span class="text-[12px] font-medium ">
                                    {{ playbackRate === 1 ? '倍速' : playbackRate + 'x' }}
                                </span>
                            </div>
                        </Popover>
                        <!-- 稍后再看 -->
                        <Popover :content="shaohouContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="flex items-center cursor-pointer group/shaohou relative">
                                <IconVideoListStroked style="font-size: 20px;" />
                            </div>
                        </Popover>
                        <!-- 小窗模式 -->
                        <Popover :content="xiaochuangContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="cursor-pointer flex items-center group/xiaochuang relative">
                                <IconTopLeftStroked style="font-size: 20px;" />
                            </div>
                        </Popover>
                        <!-- 音量 -->
                        <Popover :content="yinliangContent" position="top" :getPopupContainer=getPopupContainer>
                            <div class="relative flex group/yinliang">
                                <component :is="videoStore.isMuted || videoStore.volume === 0 ? IconMute : IconVolume1"
                                    style="font-size: 20px;" @click.stop="toggleMute" />
                            </div>
                        </Popover>
                        <!-- 网页全屏 -->
                        <Popover :content="quanping1Content" position="top" :getPopupContainer=getPopupContainer>
                            <div class="cursor-pointer flex items-center group/quanping1 relative">
                                <IconWindowAdaptionStroked style="font-size: 20px;" />
                            </div>
                        </Popover>
                        <!-- 全屏 -->
                        <Popover :content="quanping2Content" position="topRight" :getPopupContainer=getPopupContainer>
                            <button @click.stop="toggleFullScreen" class="flex items-center group/quanping2 relative">
                                <IconMaximize style="font-size: 20px;" />
                            </button>
                        </Popover>
                    </div>
                </div>
            </div>
        </div>
        <!-- 评论右侧抽屉栏 min-w是为了缩小页面时,抽屉宽度不会被一直压缩-->
        <div :class="videoStore.showComment ? 'min-w-[336px] w-[30%]' : 'w-0'" class="relative h-full">
            <!-- 背景层,在模糊的基础上创建了一个从顶部到底部都是 50% 透明黑色的均匀遮罩层。 -->
            <div class="absolute inset-0 bg-cover blur-2xl -z-10" :style="{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${props.videoData.poster})`,
            }"></div>
            <!-- 抽屉层 z-index要生效，元素必须是一个“定位元素”,把showcomment函数传过去,给叉叉按钮用.opcity做淡入淡出效果-->
            <comment-page :showComment="showComment" :videoData="videoData" class="z-10 relative"
                v-if="videoStore.showComment"></comment-page>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed, watch, reactive, onUnmounted, h } from 'vue';
import Player from 'xgplayer';
import 'xgplayer/dist/index.min.css';
import { useVideoStore } from '@/stores/videoStore';
import {
    IconPlay, IconPause, IconVolume1, IconMute, IconMaximize, IconCustomerSupport,
    IconLikeHeart, IconComment, IconStar, IconForward, IconEmoji, IconVideoListStroked, IconWindowAdaptionStroked, IconTopLeftStroked, IconPlusCircle
} from '@kousum/semi-icons-vue';
import type { VideoItem } from '@/types';
import PopoverContent from '../layout/PopoverContent.vue';
import { ToolType } from '@/enum';
import CommentPage from './CommentPage.vue';
import { Popover } from '@kousum/semi-ui-vue';

const props = defineProps<{
    videoData: VideoItem;
    isActive: boolean;
}>();

const containerRef = ref<HTMLElement | null>(null);//保存播放器最外层容器的 DOM 元素。
const playerRef = ref<HTMLElement | null>(null);//保存播放器 <div> 的 DOM 元素。
const progressBarRef = ref<HTMLElement | null>(null);//保存进度条 <div> DOM 元素。用于计算它的宽度,来计算进度条的位置
const videoStore = useVideoStore();
let playerInstance: Player | null = null;//存储播放器实例。

const isPlaying = ref(false);
const isBuffering = ref(false);
const duration = ref(0);//视频总时长（秒）。
const currentTime = ref(0);
const playbackRate = ref(1.0);//播放倍速。
const isFullScreen = ref(false);
const showControls = ref(true);//控制底部播放控制条的显示与隐藏。
const hoverTime = ref<number | null>(null);//鼠标 hover 在进度条上的时间点。
const hoverX = ref(0)//存储hover时间的距离左边的位置,用于给hover时间加style位置样式
const bufferedPercentage = ref(0);//视频缓冲进度百分比。

const states = reactive({
    isAutoPlay: false,//自动播放
    isClearScreen: false//清屏
});

const isDragging = ref(false);//标记进度条是否正在拖动。
const dragPercentage = ref(0);//拖动时的百分比位置（0~100）。
let hideTimer: any = null;//控制底部控制条自动隐藏的计时器。鼠标不动时 3 秒隐藏控制条。

const uiPercentage = computed(() => {//进度条当前小球（播放头）的位置百分比。
    if (isDragging.value) return dragPercentage.value;//若拖动中,进度条小球显示拖动的位置
    else return duration.value ? (currentTime.value / duration.value) * 100 : 0;//没拖动就显示视频播放进度
});
const showComment = () => {
    videoStore.showComment = !videoStore.showComment
}

//切换倍速
const changeSpeed = (rate: number) => {
    if (!playerInstance) return;
    playerInstance.playbackRate = rate;
};
//设置音量
const handleSetVolume = (percent: number) => {
    // percent 范围为 0 (静音) 到 1 (最大音量)
    const newVol = Math.min(1, Math.max(0, percent));
    videoStore.volume = newVol;
    videoStore.isMuted = newVol === 0;
    playerInstance!.volume = newVol; // ⚠️ 更新播放器音量
};
//渲染各个弹层
//加上这个函数,全屏时弹层也会出现.
const getPopupContainer = (): HTMLElement => {
    return (document.fullscreenElement as HTMLElement) || document.body
}
const lianboContent = h(PopoverContent, { toolType: ToolType.LianBo })
const qingpingContent = h(PopoverContent, { toolType: ToolType.QingPing })
const zhinengContent = h(PopoverContent, { toolType: ToolType.ZhiNeng })
const beisuContent = h(PopoverContent, { toolType: ToolType.BeiSu, currentRate: playbackRate.value, onSetRate: changeSpeed })//onSetRate是监听pop弹层子组件的自定义事件,在模板里的写法是@setRate='changeSpeed'
const shaohouContent = h(PopoverContent, { toolType: ToolType.ShaoHou })
const xiaochuangContent = h(PopoverContent, { toolType: ToolType.XiaoChuang })
const yinliangContent = h(PopoverContent, { toolType: ToolType.YinLiang, onSetVolumeByPercent: handleSetVolume })
const quanping1Content = h(PopoverContent, { toolType: ToolType.QuanPing1 })
const quanping2Content = h(PopoverContent, { toolType: ToolType.QuanPing2 })

const dianzanContent = h(PopoverContent, { toolType: ToolType.DianZan })
const pinglunContent = h(PopoverContent, { toolType: ToolType.PingLun })
const shoucangContent = h(PopoverContent, { toolType: ToolType.ShouCang })
const fenxiangContent = h(PopoverContent, { toolType: ToolType.FenXiang })
const tingContent = h(PopoverContent, { toolType: ToolType.Ting })
onMounted(() => {
    if (!playerRef.value) return;
    document.addEventListener("fullscreenchange", handleFullScreenChange)

    playerInstance = new Player({
        el: playerRef.value,
        url: props.videoData.url,
        poster: props.videoData.poster,
        width: '100%',
        height: '100%',
        volume: videoStore.volume,
        autoplay: false,
        controls: false,
        loop: true,
        videoInit: true,
        playsinline: true,
        keyShortcut: false,
    });

    playerInstance.on('play', () => isPlaying.value = true);
    playerInstance.on('pause', () => isPlaying.value = false);
    playerInstance.on('timeupdate', () => {
        if (!playerInstance) return;
        if (!isDragging.value) {
            currentTime.value = playerInstance.currentTime;
        }
        duration.value = playerInstance.duration;
        if (playerInstance.buffered.length > 0 && duration.value > 0) {
            const bufferedEnd = playerInstance.buffered.end(playerInstance.buffered.length - 1);
            bufferedPercentage.value = (bufferedEnd / duration.value) * 100;
        }
    });
    playerInstance.on('waiting', () => isBuffering.value = true);
    playerInstance.on('playing', () => isBuffering.value = false);
    playerInstance.on('ratechange', () => {
        if (playerInstance) playbackRate.value = playerInstance.playbackRate;
    });
});

onBeforeUnmount(() => {
    if (playerInstance) playerInstance.destroy();
});
onUnmounted(() => {
    document.removeEventListener("fullscreenchange", handleFullScreenChange)
})
const handleFullScreenChange = () => {
    //有了这个函数就能正确处理isFullScreen的值,否则只是点击全屏来切换会忽略esc切换的情况,就不准确.
    // 如果有元素处于全屏状态，它返回这个元素。如果全屏时,document.fullscreenElement 为 null.
    isFullScreen.value = !!document.fullscreenElement
    // !document.fullscreenElement
    // → 如果没有全屏元素，返回 true
    // → 如果有全屏元素，返回 false

    // !!document.fullscreenElement
    // → 双重取反，把任何值 转换成严格的布尔值

    // 有元素 → true
    // 没有元素 → false
}

//确保只有一个视频在播放,当你播放着一个视频并下滑到另一个时,上一个会被自动暂停
//active 就是 “最新的 props.isActive”
watch(() => props.isActive, (active) => {
    if (!playerInstance) return;
    if (active) {
        playerInstance.play();
    } else {
        playerInstance.pause();
        playerInstance.currentTime = 0;
    }
});

//视频的暂停和播放
const togglePlay = () => {
    if (!playerInstance) return;
    if (!props.isActive) {//判断是否是当前激活的视频,如果不是当前激活的视频,用户点击它时,不应该播放（避免多个视频同时播放）.如果它正在播放 → 强制暂停然后退出函数，不做其他操作
        if (!playerInstance.paused) playerInstance.pause();
        return;
    }
    //如果是当前激活的视频,那就切换
    if (playerInstance.paused) {
        playerInstance.play();
    } else {
        playerInstance.pause();
    }
};
//用于控制两个胶囊
const toggleState = (key: 'isAutoPlay' | 'isClearScreen') => {
    states[key] = !states[key];
};

//更新拉拽进度条的位置
const updateDragPosition = (e: MouseEvent) => {
    if (!progressBarRef.value) return;
    const rect = progressBarRef.value.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percentage = Math.min(Math.max(0, offsetX / rect.width), 1) * 100;
    dragPercentage.value = percentage;
};

//开始拉拽
const handleDragStart = (e: MouseEvent) => {
    if (!playerInstance || !duration.value) return;
    isDragging.value = true;
    e.stopPropagation();
    e.preventDefault();
    updateDragPosition(e);

    const onMouseMove = (ev: MouseEvent) => updateDragPosition(ev);
    const onMouseUp = () => {
        const targetTime = (dragPercentage.value / 100) * duration.value;
        playerInstance!.currentTime = targetTime;
        setTimeout(() => { isDragging.value = false; }, 0);//要设置为不拖拽,否则拖拽一次之后,尽管视频播放,但小球不会动了
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
};
//用于计算鼠标放在进度条上时视频所对应的时间和位置
const handleProgressHover = (e: MouseEvent) => {
    if (!duration.value) return;
    const rect = progressBarRef.value!.getBoundingClientRect();
    hoverX.value = e.clientX - rect.left
    const percent = (e.clientX - rect.left) / rect.width;
    hoverTime.value = percent * duration.value;
};


//静音切换
const toggleMute = () => {
    if (!playerInstance) return;
    if (videoStore.isMuted) {
        videoStore.isMuted = false;
        playerInstance.volume = videoStore.volume || 0.5;
    } else {
        videoStore.isMuted = true;
        playerInstance.volume = 0;
    }
};

//全屏切换
const toggleFullScreen = () => {
    if (!containerRef.value) return;
    //如果当前不是全屏状态
    if (!document.fullscreenElement) {
        containerRef.value.requestFullscreen();//进入全屏模式
        isFullScreen.value = true;
    } else {
        document.exitFullscreen();
        isFullScreen.value = false;
    }
};
//控制控制栏的深浅颜色变化
const handleMouseMove = () => {
    showControls.value = true;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
        if (isPlaying.value) showControls.value = false;
    }, 1000);
};
const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};
defineExpose({
    togglePlay,
});
</script>

<style scoped>
/* 隐藏浏览器自带的视频播放器控制条 */
video::-webkit-media-controls {
    display: none !important;
}
</style>