<template>
    <div class="flex flex-col h-full">
        <!-- 头部 -->
        <div class="flex justify-around items-center text-lg border-b-[1px] border-white/10">
            <div v-for="(tab, index) in tabs" :key="tab" class=" hover:text-white cursor-pointer py-4 border-b"
                :class="[index === videoStore.activeIndex ? 'border-dy-red text-white' : 'border-transparent text-white/50 hover:border-white/50']"
                @click="videoStore.activeIndex = index">
                {{ tab }}</div>
            <div class="text-3xl ml-30 text-white/50 hover:text-white cursor-pointer" @click="showComment">×</div>
        </div>
        <div class="p-3 select-text" v-if=" videoStore.activeIndex === 1">全部评论({{ videoData.comments }})</div>
        <!-- 评论部分 -->
        <!-- 有评论时候的样式 -->
        <div v-if=" videoStore.activeIndex === 1 && videoData.comments !== 0"
            class="comment-wrapper px-[14px] overflow-y-auto flex-1 " ref="commentWrapper" @wheel.stop>
            <every-comment v-for="item in visibleComments" :key="item.commentID" :item="item"></every-comment>
            <div v-if="loading" class="text-center py-3 text-white/50 text-sm">
                加载中...
            </div>
        </div>
        <!-- 没有评论的样式 -->
        <div v-if=" videoStore.activeIndex === 1 &&videoData.comments === 0"
            class="flex-1 flex flex-col items-center justify-center gap-10">
            <div class="inline-block text-white/50" style="transform: scale(4);">
                <IconComment size="extra-large" />
            </div>
            <span class="text-white/50 text-sm">暂无评论</span>
        </div>
        <!-- 尾部:发送评论的框 -->
        <div v-if=" videoStore.activeIndex === 1" class="h-[80px] w-full flex justify-center items-center">
            <div class="h-[60%] w-[90%] bg-white/20 pl-3 rounded-2xl flex justify-between items-center border border-transparent  
            hover:border-white/20 hover:bg-white/30 focus-within:border-white/20 focus:bg-white/30">
                <!-- input元素没有高度,自动strech拉伸撑满父容器,所以不用写items-center也垂直居中了,items-center是作用于后面那个div块的 -->
                <input v-model="inputText" class="outline-none border-none w-full" placeholder="留下你的精彩评论吧" @keydown.enter="PublishComment"></input>
                <div class="flex gap-2 mr-5 text-white/20" style="transform: scale(1.3)">
                    <IconImage class="hover:text-white/70 cursor-pointer"></IconImage>
                    <IconAt class="hover:text-white/70 cursor-pointer"></IconAt>
                    <IconEmoji class="hover:text-white/70 cursor-pointer"></IconEmoji>
                    <IconSend v-if="inputText" class="cursor-pointer text-dy-red" @click='PublishComment' ></IconSend>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { useVideoStore } from '@/stores/videoStore';
import { type CommentItem, type VideoItem } from '@/types';
import EveryComment from './EveryComment.vue';
import { v4 as uuidv4 } from 'uuid';
import { computed, ref } from 'vue';
import { useInfiniteScroll } from '@vueuse/core';
import { IconComment,IconEmoji,IconImage,IconAt,IconSend } from '@kousum/semi-icons-vue';
    const props = defineProps<{
        showComment: () => void
        videoData: VideoItem
    }>()
    const tabs = ['TA的作品', '评论', '相关推荐']
    const videoStore = useVideoStore()

    //无限滚动
    const commentWrapper = ref<HTMLElement | null>(null)
    const batchSize = 10
    const loading = ref(false)
    const visibleCount = ref(batchSize)
    // 显示1级评论的前 visibleCount 条评论
    const visibleComments = computed(() =>
        props.videoData.commentList.slice(0, visibleCount.value)
    )
    const inputText=ref('')//用来双向绑定评论框
    // 无限滚动
    useInfiniteScroll(
        commentWrapper,
        () => {
            // 已经全部加载完
            if (visibleCount.value >= props.videoData.commentList.length) return
            loading.value = true
            //模拟加载
            setTimeout(() => {
                visibleCount.value += batchSize
                loading.value = false
            }, 1000)
        },
        { distance: 10 } // 距离底部 10px 自动触发
    )
    const PublishComment=()=>{
        const commentObject=ref<CommentItem>({
            level:1,
            commentID:uuidv4(),
            avatar: 'https://fastly.picsum.photos/id/756/200/200.jpg?hmac=-fG1ZTuVYfQwwG3YNud2RtcOvYGcI86kRjc1pVQvO6c',
            nickname: 'user',
            time: new Date().toLocaleString(),
            likes: 0,
            isLiked:false,
            content: inputText.value,
            moreReplies:false ,
        })
            props.videoData.commentList.unshift(commentObject.value)
            props.videoData.comments+=1
            inputText.value=''
        
    }
</script>
<style>
/* 滚动条样式 */
.comment-wrapper::-webkit-scrollbar {
    background: transparent;
    width: 6px;
}
.comment-wrapper::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
}
</style>