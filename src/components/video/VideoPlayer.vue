<template>
    <div ref="containerRef" class="relative w-full h-full bg-black overflow-hidden group select-none"
        @mousemove="handleMouseMove" @mouseleave="showControls = false" @wheel.prevent="handleWheel">

        <div ref="playerRef" class="w-full h-full"></div>

        <div v-if="!isPlaying && !isBuffering"
            class="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <IconPlay class="text-white/80 opacity-80"
                style="font-size: 80px; filter: drop-shadow(0 0 10px rgba(0,0,0,0.5));" />
        </div>

        <div v-if="isActive" class="absolute inset-0 z-10" @click="togglePlay"></div>

        <div class="absolute right-4 bottom-[100px] z-30 flex flex-col gap-6 items-center transition-transform duration-300"
            :class="isFullScreen ? 'translate-x-[150%]' : 'translate-x-0'">
            <div class="relative cursor-pointer hover:scale-105 transition-transform">
                <div class="w-12 h-12 rounded-full border-[1px] border-white/50 overflow-hidden p-[1px]">
                    <img :src="videoData.poster" class="w-full h-full rounded-full object-cover" />
                </div>
                <div
                    class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-dy-red rounded-full w-5 h-5 flex items-center justify-center">
                    <IconPlus class="text-white w-3 h-3" />
                </div>
            </div>
            <div class="flex flex-col items-center cursor-pointer group/action">
                <IconLikeHeart size="extra-large"
                    :class="videoData.isLiked ? 'text-dy-red' : 'text-white drop-shadow-md'" />
                <span class="text-white text-xs mt-1 drop-shadow-md">{{ videoData.likes }}</span>
            </div>
            <div class="flex flex-col items-center cursor-pointer group/action">
                <IconComment size="extra-large" class="text-white drop-shadow-md" />
                <span class="text-white text-xs mt-1 drop-shadow-md">{{ videoData.comments }}</span>
            </div>
            <div class="flex flex-col items-center cursor-pointer group/action">
                <IconStar size="extra-large" class="text-white drop-shadow-md" />
                <span class="text-white text-xs mt-1 drop-shadow-md">{{ videoData.shares }}</span>
            </div>
            <div class="flex flex-col items-center cursor-pointer group/action">
                <IconForward size="extra-large" class="text-white drop-shadow-md" />
                <span class="text-white text-xs mt-1 drop-shadow-md">分享</span>
            </div>
        </div>

        <div class="absolute bottom-0 left-0 right-0 z-40 flex flex-col justify-end pb-2 pt-24 px-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-300"
            :class="showControls || !isPlaying ? 'opacity-100' : 'opacity-0'">

            <div class="mb-2 max-w-[70%] pointer-events-none">
                <div class="text-white text-[18px] font-bold mb-1 drop-shadow-md">@{{ videoData.author }}</div>
                <div class="text-white/90 text-[15px] leading-snug drop-shadow-md line-clamp-2">
                    {{ videoData.title }} <span class="text-white/80 ml-2">{{ videoData.description }}</span>
                </div>
            </div>

            <div ref="progressBarRef"
                class="group/progress relative w-full h-3 cursor-pointer flex items-center touch-none pointer-events-auto z-50 mb-1"
                @mousedown.stop="handleDragStart" @mousemove="handleProgressHover" @mouseleave="hoverTime = null">
                <div
                    class="relative w-full h-[2px] group-hover/progress:h-[4px] bg-white/20 rounded-full transition-all duration-200">
                    <div class="absolute left-0 top-0 h-full bg-white/40 rounded-full"
                        :style="{ width: bufferedPercentage + '%' }"></div>
                    <div class="absolute left-0 top-0 h-full bg-white/90 group-hover/progress:bg-dy-red rounded-full"
                        :style="{ width: uiPercentage + '%' }"></div>
                    <div class="absolute top-1/2 -translate-y-1/2 h-3 w-3 bg-white rounded-full shadow-sm transform -translate-x-1/2 scale-0 group-hover/progress:scale-100 transition-transform duration-200"
                        :class="{ '!scale-100': isDragging }" :style="{ left: uiPercentage + '%' }"></div>
                </div>
                <div v-if="hoverTime !== null && !isDragging"
                    class="absolute -top-8 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded font-mono"
                    :style="{ left: hoverTimePos + '%' }">
                    {{ formatTime(hoverTime) }}
                </div>
            </div>

            <div class="flex items-center justify-between h-10 relative z-40">

                <div class="flex items-center gap-3 flex-1">
                    <button @click.stop="togglePlay" class="text-white hover:text-dy-red transition-colors">
                        <component :is="isPlaying ? IconPause : IconPlay" style="font-size: 24px;" />
                    </button>

                    <div class="text-[13px] text-white font-medium font-mono min-w-[90px]">
                        {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
                    </div>

                    <div
                        class="flex-1 max-w-[400px] h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center px-3 border border-transparent focus-within:border-white/30 transition-colors cursor-text group/input ml-2 pointer-events-auto">

                        <div class="flex items-center gap-3 mr-1">

                            <div class="relative cursor-pointer hover:opacity-80">
                                <span
                                    class="text-white/90 font-bold text-[15px] select-none font-sans tracking-wide">弹</span>
                                <div
                                    class="absolute -bottom-0.5 -right-1.5 bg-dy-red rounded-full w-3 h-3 flex items-center justify-center border-[1.5px] border-[#333] shadow-sm">
                                    <svg width="6" height="6" viewBox="0 0 48 48" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 24L20 34L38 16" stroke="white" stroke-width="10"
                                            stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                            </div>

                            <div class="relative cursor-pointer hover:opacity-80">
                                <span
                                    class="text-white/90 font-bold text-[15px] select-none font-sans tracking-wide">弹</span>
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

                        <div class="w-[1px] h-3 bg-white/20 mx-3"></div>

                        <input type="text" placeholder="发一条友好的弹幕吧"
                            class="bg-transparent border-none outline-none flex-1 text-white/90 text-[13px] placeholder-white/50 h-full" />

                        <IconEmoji class="text-white/70 hover:text-white cursor-pointer ml-2" />
                    </div>
                </div>

                <div class="flex items-center gap-4 text-white/90 select-none pointer-events-auto">

                    <div class="flex items-center gap-1.5 cursor-pointer group/toggle"
                        @click="toggleState('isAutoPlay')">
                        <div class="w-8 h-4 rounded-full relative transition-colors duration-200"
                            :class="states.isAutoPlay ? 'bg-dy-red' : 'bg-white/20'">
                            <div class="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200"
                                :class="states.isAutoPlay ? 'translate-x-4' : 'translate-x-0'"></div>
                        </div>
                        <span class="text-[12px] font-medium leading-none">连播</span>
                    </div>

                    <div class="flex items-center gap-1.5 cursor-pointer group/toggle"
                        @click="toggleState('isClearScreen')">
                        <div class="w-8 h-4 rounded-full relative transition-colors duration-200"
                            :class="states.isClearScreen ? 'bg-dy-red' : 'bg-white/20'">
                            <div class="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200"
                                :class="states.isClearScreen ? 'translate-x-4' : 'translate-x-0'"></div>
                        </div>
                        <span class="text-[12px] font-medium leading-none">清屏</span>
                    </div>

                    <div class="h-6 flex items-center cursor-pointer hover:text-white">
                        <span class="text-[12px] font-medium">智能</span>
                    </div>

                    <div class="relative group/speed h-6 flex items-center cursor-pointer min-w-[28px] justify-center">
                        <span class="text-[12px] font-medium hover:text-white">{{ playbackRate === 1 ? '倍速' :
                            playbackRate + 'x' }}</span>
                        <div
                            class="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-10 bg-black/80 rounded-md py-1 hidden group-hover/speed:block">
                            <div v-for="rate in [2.0, 1.5, 1.25, 1.0, 0.75]" :key="rate"
                                class="text-center text-[12px] py-1.5 hover:text-dy-red cursor-pointer transition-colors leading-none"
                                :class="{ 'text-dy-red': playbackRate === rate }" @click.stop="changeSpeed(rate)">
                                {{ rate === 1.0 ? '1.0x' : rate + 'x' }}
                            </div>
                        </div>
                    </div>

                    <div class="cursor-pointer hover:text-white flex items-center" title="画中画">
                        <svg width="20" height="20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="6" y="6" width="36" height="36" rx="3" stroke="currentColor" stroke-width="3" />
                            <path d="M24 25H36V35H24V25Z" fill="currentColor" stroke="none" />
                        </svg>
                    </div>

                    <div class="relative group/volume cursor-pointer flex items-center h-6">
                        <component :is="volumeStore.isMuted || volumeStore.volume === 0 ? IconMute : IconVolume1"
                            style="font-size: 20px;" class="hover:text-white" @click.stop="toggleMute" />
                        <div
                            class="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-8 h-28 bg-black/80 rounded-md hidden group-hover/volume:flex flex-col items-center justify-end pb-3 pt-3">
                            <div class="text-[12px] mb-2 text-white">{{ Math.round(volumeStore.volume * 100) }}</div>
                            <div class="relative w-1 h-20 bg-white/30 rounded-full cursor-pointer"
                                @click.stop="handleVolumeClick">
                                <div class="absolute bottom-0 left-0 w-full bg-dy-red rounded-full"
                                    :style="{ height: (volumeStore.volume * 100) + '%' }"></div>
                                <div class="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-sm"
                                    :style="{ bottom: (volumeStore.volume * 100) + '%', marginBottom: '-5px' }"></div>
                            </div>
                        </div>
                    </div>

                    <div class="cursor-pointer hover:text-white flex items-center" title="网页全屏">
                        <svg width="20" height="20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 6C10 6 6 6 6 10V38C6 42 10 42 10 42H38C38 42 42 42 42 38V10C42 6 38 6 38 6H10Z"
                                stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
                            <path d="M24 6V42" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                            <path d="M6 24H42" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                        </svg>
                    </div>

                    <button @click.stop="toggleFullScreen"
                        class="hover:text-white transition-transform flex items-center">
                        <IconExpand style="font-size: 20px;" />
                    </button>

                </div>
            </div>
        </div>

        <div v-if="toastMsg"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/70 text-white px-4 py-2 rounded text-sm z-50 fade-in-out pointer-events-none">
            {{ toastMsg }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed, watch, reactive } from 'vue';
import Player from 'xgplayer';
import 'xgplayer/dist/index.min.css';
import { useVideoStore } from '@/stores/videoStore';
import {
    IconPlay, IconPause, IconVolume1, IconMute, IconExpand,
    IconLikeHeart, IconComment, IconStar, IconForward, IconPlus, IconEmoji, IconSetting
} from '@kousum/semi-icons-vue';
import type { VideoItem } from '@/types';

const props = defineProps<{
    videoData: VideoItem;
    isActive: boolean;
}>();

const containerRef = ref<HTMLElement | null>(null);
const playerRef = ref<HTMLElement | null>(null);
const progressBarRef = ref<HTMLElement | null>(null);
const volumeStore = useVideoStore();
let playerInstance: Player | null = null;

const isPlaying = ref(false);
const isBuffering = ref(false);
const duration = ref(0);
const currentTime = ref(0);
const playbackRate = ref(1.0);
const isFullScreen = ref(false);
const showControls = ref(true);
const hoverTime = ref<number | null>(null);
const hoverTimePos = ref(0);
const toastMsg = ref('');
const bufferedPercentage = ref(0);

const states = reactive({
    isAutoPlay: false,
    isClearScreen: false
});

const isDragging = ref(false);
const dragPercentage = ref(0);
let hideTimer: any = null;
let toastTimer: any = null;

const uiPercentage = computed(() => {
    if (isDragging.value) return dragPercentage.value;
    return duration.value ? (currentTime.value / duration.value) * 100 : 0;
});

onMounted(() => {
    if (!playerRef.value) return;

    playerInstance = new Player({
        el: playerRef.value,
        url: props.videoData.url,
        poster: props.videoData.poster,
        width: '100%',
        height: '100%',
        volume: volumeStore.volume,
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

watch(() => [props.isActive, volumeStore.volume] as const, ([isActive, newVolume]) => {
    if (!playerInstance) return;
    if (isActive) {
        playerInstance.volume = newVolume;
    }
}, { immediate: true });

watch(() => props.isActive, (active) => {
    if (!playerInstance) return;
    if (active) {
        playerInstance.play();
    } else {
        playerInstance.pause();
        playerInstance.currentTime = 0;
    }
});

const togglePlay = () => {
    if (!playerInstance) return;
    if (!props.isActive) {
        if (!playerInstance.paused) playerInstance.pause();
        return;
    }
    if (playerInstance.paused) {
        playerInstance.play();
    } else {
        playerInstance.pause();
    }
};

const toggleState = (key: 'isAutoPlay' | 'isClearScreen') => {
    states[key] = !states[key];
    showToast(`${key === 'isAutoPlay' ? '连播' : '清屏'}: ${states[key] ? '开' : '关'}`);
};

const updateDragPosition = (e: MouseEvent) => {
    if (!progressBarRef.value) return;
    const rect = progressBarRef.value.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percentage = Math.min(Math.max(0, offsetX / rect.width), 1) * 100;
    dragPercentage.value = percentage;
};

const handleDragStart = (e: MouseEvent) => {
    if (!playerInstance || !duration.value) return;
    isDragging.value = true;

    // 记录是否在播放，如果是，暂时暂停
    const wasPlaying = !playerInstance.paused;
    if (wasPlaying) playerInstance.pause();

    updateDragPosition(e);

    const onMouseMove = (ev: MouseEvent) => updateDragPosition(ev);
    const onMouseUp = () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);

        const targetTime = (dragPercentage.value / 100) * duration.value;
        playerInstance!.currentTime = targetTime;

        if (wasPlaying) playerInstance!.play();

        setTimeout(() => { isDragging.value = false; }, 50);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
};

const handleProgressHover = (e: MouseEvent) => {
    if (!duration.value) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    hoverTime.value = percent * duration.value;
    hoverTimePos.value = percent * 100;
};

const changeSpeed = (rate: number) => {
    if (!playerInstance) return;
    playerInstance.playbackRate = rate;
    showToast(`倍速: ${rate}x`);
};

const handleWheel = (e: WheelEvent) => {
    if (!playerInstance) return;
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    let newVol = Math.min(1, Math.max(0, volumeStore.volume + delta));
    volumeStore.volume = newVol;
    volumeStore.isMuted = newVol === 0;
    showToast(`音量: ${Math.round(newVol * 100)}%`);
};

const handleVolumeClick = (e: MouseEvent) => {
    const wrapper = (e.currentTarget as HTMLElement);
    const wrapRect = wrapper.getBoundingClientRect();
    const height = wrapRect.height;
    const clickY = e.clientY - wrapRect.top;
    const percent = 1 - (clickY / height);
    const newVol = Math.min(1, Math.max(0, percent));
    volumeStore.volume = newVol;
    volumeStore.isMuted = false;
};

const toggleMute = () => {
    if (!playerInstance) return;
    if (volumeStore.isMuted) {
        volumeStore.isMuted = false;
        playerInstance.volume = volumeStore.volume || 0.5;
    } else {
        volumeStore.isMuted = true;
        playerInstance.volume = 0;
    }
};

const toggleFullScreen = () => {
    if (!containerRef.value) return;
    if (!document.fullscreenElement) {
        containerRef.value.requestFullscreen();
        isFullScreen.value = true;
    } else {
        document.exitFullscreen();
        isFullScreen.value = false;
    }
};

const handleMouseMove = () => {
    showControls.value = true;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
        if (isPlaying.value) showControls.value = false;
    }, 3000);
};

const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const showToast = (msg: string) => {
    toastMsg.value = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastMsg.value = '', 1500);
};

defineExpose({
    togglePlay,
    toggleFullScreen
});
</script>

<style scoped>
.fade-in-out {
    animation: fadeInOut 1.5s ease-in-out forwards;
}

@keyframes fadeInOut {
    0% {
        opacity: 0;
        transform: translate(-50%, -40%);
    }

    10% {
        opacity: 1;
        transform: translate(-50%, -50%);
    }

    80% {
        opacity: 1;
        transform: translate(-50%, -50%);
    }

    100% {
        opacity: 0;
        transform: translate(-50%, -60%);
    }
}

video::-webkit-media-controls {
    display: none !important;
}
</style>