<template>
    <div class="h-full w-full overflow-hidden">
        <!-- 配置成了垂直方向 (vertical)，每次滚动一整屏 -->
        <!-- 显式注入 Swiper 功能模块（鼠标滚轮和键盘控制） -->
        <!-- 启用鼠标滚轮滑动翻页。 -->
        <!-- 启用键盘控制（例如上下箭头）-->
        <!-- 鼠标拖动翻页（在 Swiper 垂直模式下）是通过 Swiper自动实现的。不需要什么代码 -->
        <!-- 设置:noSwipingSelector="'.no-swiping'",
     然后给音量条和进度条父容器加 no-swiping 类,Swiper 内部会跳过带.no-swiping 的元素的拖拽事件。这样 拖拽的mousedown 就能被 Vue 捕获。否则上下拖拽就只会是上下滑动视频 而左右拖拽进度条不起作用-->

        <swiper :direction="'vertical'" :modules="[Mousewheel, Keyboard]" :mousewheel="true"
            :keyboard="{ enabled: true }" class="w-full h-full" @slideChange="onSlideChange" @swiper="onSwiperInit"
            :noSwiping="true" :noSwipingSelector="'.no-swiping'">
            <swiper-slide v-for="(video, index) in store.videoList" :key="video.id">
                <!-- Swiper 负责“滑”，VideoPlayer 负责“播”。 -->
                <!-- :ref="(el) => setPlayerRef(el, index)"，组件挂载时自动执行，el就是VideoPlayer组件的实例，是vue自动传过来的。 -->
                <!-- 把当前正在的视频页的index编号传给子组件. -->
                <VideoPlayer :ref="(el) => setPlayerRef(el, index)" :videoData="video"
                    :isActive="currentIndex === index" />
            </swiper-slide>
        </swiper>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Mousewheel, Keyboard } from 'swiper/modules';
import 'swiper/css';
import VideoPlayer from '@/components/video/VideoPlayer.vue';
import { useVideoStore } from '@/stores/videoStore';

const store = useVideoStore();
const currentIndex = ref(0);
const swiperInstance = ref<any>(null);
const playerRefs = ref<any>({}); // 存储<VideoPlayer >子组件引用

// 初始化后，会自动触发swiper事件，再回调这个函数，获取swiper实例，用于之后做：跳转、更新、滑动控制等
const onSwiperInit = (swiper: any) => {
    swiperInstance.value = swiper;
};
//滑动时，修改当前的index
const onSlideChange = (swiper: any) => {
    currentIndex.value = swiper.activeIndex;//当前滑动到的视频的index
};
// 存储<VideoPlayer >子组件引用
const setPlayerRef = (el: any, index: number) => {
    if (el) playerRefs.value[index] = el;
};

// 在整个页面监听键盘事件监听 (空格播放/暂停)
const handleGlobalKeydown = (e: KeyboardEvent) => {
    // 如果焦点在输入框内，不触发快捷键，如果当前正在输入内容（例如输入弹幕、评论），你按空格应该是打字，而不是让视频暂停
    if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

    //如果按了空格
    if (e.code === 'Space') {
        e.preventDefault(); // 阻止默认事件，防止页面滚动
        const activePlayer = playerRefs.value[currentIndex.value];//取到当前播放的视频播放器实例。
        if (activePlayer) {
            activePlayer.togglePlay();//实现播放 / 暂停切换。
        }
    }
    // 上下键由 Swiper Keyboard 模块自动处理，无需手动绑定
};

onMounted(() => {
    window.addEventListener('keydown', handleGlobalKeydown);
});

onUnmounted(() => {
    window.removeEventListener('keydown', handleGlobalKeydown);
});
</script>