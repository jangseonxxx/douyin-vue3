<template>
    <!-- 右下角组件的弹层 -->
    <div v-if="toolType === ToolType.LianBo"
        class="bg-dy-card flex justify-center items-center w-20 h-10 rounded-md gap-1">
        <div class="text-xs font-mono">自动连播</div>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">K</div>
    </div>
    <div v-if="toolType === ToolType.QingPing"
        class="bg-dy-card flex justify-center items-center w-15 h-10 rounded-md gap-1">
        <div class="text-xs font-mono">清屏</div>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">K</div>
    </div>
    <div v-if="toolType === ToolType.ZhiNeng"
        class="bg-dy-card flex justify-center items-center w-20 h-38 rounded-md gap-1">
        <div class="text-xs font-mono flex flex-col justify-around space-y-3 py-4">
            <div>超清 2K</div>
            <div>高清 1080P</div>
            <div>高清 720P</div>
            <div>标清 540P</div>
            <div>智能</div>
        </div>
    </div>
    <div v-if="toolType === ToolType.BeiSu"
        class="bg-dy-card flex justify-center items-center w-20 h-50 rounded-md gap-1">
        <div class="text-xs font-mono flex flex-col items-center space-y-3 py-3">
            <div v-for="rate in [3.0, 2.0, 1.5, 1.25, 1.0, 0.75, 0.5]" :key="rate" @click=""
                class="hover:bg-white/40 cursor-pointer px-1 rounded-md w-10 flex justify-center"
                :class="{ 'bg-white/40': currentRate === rate }" @click.stop="emit('setRate', rate)">
                {{ rate + 'x' }}
            </div>
        </div>
    </div>
    <div v-if="toolType === ToolType.ShaoHou"
        class="bg-dy-card flex justify-center items-center w-20 h-10 rounded-md gap-1">
        <span class="text-xs font-mono">稍后再看</span>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">L</div>
    </div>
    <div v-if="toolType === ToolType.XiaoChuang"
        class="bg-dy-card flex justify-center items-center w-20 h-10 rounded-md gap-1">
        <span class="text-xs font-mono">小窗模式</span>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">U</div>
    </div>
    <div v-if="toolType === ToolType.YinLiang" @wheel.prevent="handleVolumeWheel"
        class="bg-dy-card flex flex-col justify-center items-center w-8 h-50 rounded-md gap-1">
        <!-- 音量数值 -->
        <div>{{ (store.volume * 100).toFixed(0) }}</div>
        <!-- 音量条 -->
        <div class="relative w-1 h-40 bg-white/30 rounded-full cursor-pointer no-swiping" ref="volumeBarRef"
            @mousedown.stop="handleVolumeDragStart">
            <!-- 真实音量 -->
            <div class="absolute bottom-0 left-0 w-full bg-dy-red rounded-full"
                :style="{ height: (store.volume * 100) + '%' }"></div>
            <!-- 音量球 -->
            <div class="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full"
                :style="{ bottom: (store.volume * 100) + '%' }"></div>
        </div>
    </div>
    <div v-if="toolType === ToolType.QuanPing1"
        class="bg-dy-card flex justify-center items-center w-20 h-10 rounded-md gap-1">
        <span class="text-xs font-mono">网页全屏</span>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">Y</div>
    </div>
    <div v-if="toolType === ToolType.QuanPing2"
        class="bg-dy-card flex justify-center items-center w-20 h-10 rounded-md gap-1">
        <span class="text-xs font-mono">进入全屏</span>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">H</div>
    </div>
    <!-- 评论右侧的更多弹层:复制评论 -->
    <div v-if="toolType === ToolType.GengDuo"
        class="bg-dy-card flex justify-center items-center w-20 h-10 rounded-md gap-1">
        <div class="cursor-pointer rounded-md hover:bg-white/10 flex py-1 px-2"
            @click="CopyContent(CommentContent as string)">
            <span class="text-xs font-mono text-white/70">复制评论</span>
        </div>
    </div>
    <!-- 搜索框的弹层,@mousedown.prevent防止该弹层获取到焦点,从而保证点击时,输入框一直聚焦,弹层一直存在 -->
    <div v-if="toolType === ToolType.SouSuo" class="bg-dy-bg rounded-md border border-gray-500 sousuoPop"
        @mousedown.prevent :style="{ width: width + 'px' }">
        <div class="flex justify-between p-4 text-white/50">
            <div class="font-bold">历史记录</div>
            <div class="flex items-center hover:text-white/70 cursor-pointer" @click="store.searchRecord = []">
                <icon-delete></icon-delete>
                清除记录
            </div>
        </div>
        <div class="flex flex-wrap gap-2 pl-3 pb-5">
            <div v-for="item in store.searchRecord" :key="item"
                class="text-white/80 p-2 bg-white/10 rounded-md hover:bg-white/30 cursor-pointer relative group/item">
                {{ item }}
                <!-- 右上角叉叉 -->
                <div class="h-3 w-3 bg-dy-hover rounded-full absolute -right-1 -top-1 opacity-0 group/close group-hover/item:opacity-100"
                    @click="deleteRecord(item)">
                    <IconCrossStroked size="extra-small"
                        class="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 group-hover/close:text-white" />
                </div>
            </div>
        </div>

    </div>
    <!-- 右侧组件的弹层 -->
    <div v-if="toolType === ToolType.DianZan" class="flex justify-center items-center gap-1">
        <div class="text-xs font-mono">点赞</div>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">Z</div>
    </div>
    <div v-if="toolType === ToolType.PingLun" class="flex justify-center items-center gap-1">
        <div class="text-xs font-mono">评论</div>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">X</div>
    </div>
    <div v-if="toolType === ToolType.ShouCang" class="w-80 h-60 bg-dy-card rounded-md shadow-[0_0_20px_rgb(0,0,0)]">
        <div class="text-xs font-mono text-white/60 pt-3 pl-5">选择收藏夹</div>
        <div class="flex flex-col justify-center items-center gap-3 pt-10">
            <div class="scale-500">
               <IconFolder :style="{color:'rgba(255,255,255,0.3)'}"/> 
            </div>
            <div class="pt-3">暂无收藏夹~</div>
            <div class="w-35 h-10 bg-dy-red flex justify-center items-center rounded-xl">
                <div>+ 新建收藏夹</div>
            </div>
        </div>
    </div>
    <div v-if="toolType === ToolType.FenXiang" class="flex justify-center items-center">
        <div class="text-xs font-mono">分享</div>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">Z</div>
    </div>
    <div v-if="toolType === ToolType.Ting" class="flex justify-center items-center gap-1">
        <div class="text-xs font-mono">听抖音</div>
        <div class="w-5 h-5 rounded-md text-black bg-white flex items-center justify-center">T</div>
    </div>


</template>
<script lang="ts" setup>
import { useCopyContent } from '@/composables';
import { ToolType } from '@/enum';
import { useVideoStore } from '@/stores/videoStore';
import { ref } from 'vue';
import { IconDelete, IconCrossStroked,IconFolder } from '@kousum/semi-icons-vue';
const { CopyContent } = useCopyContent()
defineProps<{
    toolType: ToolType
    currentRate?: number
    CommentContent?: string//给复制的弹窗传要复制的内容
    width?: number//搜索框的弹窗的高度,父组件搜索框决定
}>()
const emit = defineEmits<{
    (e: 'setRate', rate: number): void
    (e: 'set-volume-by-percent', percent: number): void // 传递 0.0 到 1.0 的百分比
}>()
const store = useVideoStore()
const volumeBarRef = ref<HTMLElement | null>(null);//用于保存音量条的dom元素
const VOLUME_STEP = 0.05; // 增加音量调节的步长,每次滚轮调节 5% 的音量

//滚轮调节音量
const handleVolumeWheel = (e: WheelEvent) => {
    // 阻止默认行为已在模板中通过 @wheel.prevent 完成，但我们可以在这里再次确认
    // e.preventDefault(); 
    e.stopPropagation(); // 阻止事件冒泡到 Swiper

    const currentVolume = store.volume;
    let newVolume: number;

    // e.deltaY > 0 表示向下滚动 (通常意味着减少音量)
    if (e.deltaY > 0) {
        newVolume = currentVolume - VOLUME_STEP;
    }
    // e.deltaY < 0 表示向上滚动 (通常意味着增加音量)
    else if (e.deltaY < 0) {
        newVolume = currentVolume + VOLUME_STEP;
    } else {
        return; // deltaY == 0, 不操作
    }
    // 限制音量在 0.0 到 1.0 之间
    newVolume = Math.min(Math.max(0, newVolume), 1);

    // 派发事件给父组件，更新音量
    emit('set-volume-by-percent', newVolume);
};
//处理音量的拖拽
const handleVolumeDragStart = (e: MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    updateVolumePosition(e);

    //鼠标移动监听的回调函数
    const onMouseMove = (ev: MouseEvent) => {
        updateVolumePosition(ev);
    };

    //取消监听的回调函数
    const onMouseUp = () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);//全局追踪
    window.addEventListener('mouseup', onMouseUp);
};

const updateVolumePosition = (e: MouseEvent) => {
    // 确保我们拿到的是音量条的 DOM 元素
    const volumeBar = volumeBarRef.value;
    if (!volumeBar) return;

    const rect = volumeBar.getBoundingClientRect();

    // 计算点击位置e.clientY和音量条高度rect.top的差值.y越大,说明点击越往下,音量越低.relativeY越大.
    const relativeY = e.clientY - rect.top;

    // position = 0.0 (顶部，最大音量) 到 1.0 (底部，最小音量)
    let position = Math.min(Math.max(0, relativeY / rect.height), 1);

    // 派发事件，将百分比 (1.0 - position) 传递给父组件
    // 1 - position 使 0 为静音，1 为最大音量
    emit('set-volume-by-percent', 1 - position);
};

const deleteRecord = (item: string) => {
    store.searchRecord = store.searchRecord.filter((each) => each !== item)
}
</script>