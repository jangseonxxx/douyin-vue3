<template>
    <div class="flex mb-3 select-text">
        <!-- 左侧头像区域 flex-shrink-0表示不允许被压缩,因为flex默认是允许压缩的-->
        <div class="mr-3 flex-shrink-0" :class="item.level === 1 ? 'w-[42px]' : 'w-[30px]'">
            <img :src="item.avatar" class="rounded-full"></img>
        </div>
        <!-- 右侧内容区域 -->
        <div class="flex-1 group/commentcontent">
            <!-- 昵称和更多区域 -->
            <div class="flex justify-between">
                <span class="text-sm text-white/80 cursor-pointer hover:text-white">{{ item.nickname }}</span>
                <Popover :content="gengduoContent" position="left">
                    <div class="group/gengduo relative">
                        <IconMore class="opacity-0 group-hover/commentcontent:opacity-100 cursor-pointer "></IconMore>
                    </div>
                </Popover>
            </div>
            <!-- 如果没有被折叠内容 -->
            <div v-if="!hide">
                <!-- 评论文字区 -->
                <div class="py-1">{{ item.content }}</div>
                <!-- 时间 -->
                <span class="text-sm text-white/60">{{ item.time }}</span>
                <!-- 内容底部几个标识符 -->
                <div class="flex mt-2 justify-start gap-3 items-center text-white/60"
                    :class="{ 'mb-3': item.level === 1 }">
                    <div class="flex items-center gap-1 cursor-pointer hover:text-white">
                        <IconComment></IconComment>
                        回复
                    </div>
                    <div class="flex items-center gap-1 cursor-pointer hover:text-white"
                        @click="CopyContent(item.content)">
                        <IconForward></IconForward>
                        复制
                    </div>
                    <div class="flex items-center gap-1 cursor-pointer hover:text-white" @click="likeComment">
                        <IconLikeHeart :class="['heart-icon', { 'text-dy-red': item.isLiked }, { 'animate': animate }]">
                        </IconLikeHeart>
                        {{ item.likes }}
                    </div>
                    <div class="flex items-center cursor-pointer hover:text-white">
                        <IconEyeClosedSolid @click="hideComment"></IconEyeClosedSolid>
                    </div>
                </div>
                <!-- 1级评论的更多回复区域 -->
                <div v-if="item.level === 1 && item.moreReplies && show2 === false"
                    class="flex justify-start gap-1 text-white/30 text-xs mt-4">
                    <!-- 线 -->
                    <div class="mt-1 border-t w-10"></div>
                    <!-- 展开更多回复 -->
                    <span class="flex cursor-pointer hover:text-white/80" @click="getMore">展开{{ item.replies?.length
                    }}条回复
                        <IconChevronDown></IconChevronDown>
                    </span>
                </div>
                <!-- 二级评论渲染（递归） -->
                <every-comment v-if="show2" v-for="(child, index) in visibleReplies" :key="index" :item="child" />
                <!-- 2级评论的更多回复区域 -->
                <div v-if="item.level === 1 && show2 === true && item.replies && showCount <= item.replies?.length"
                    class="flex justify-start gap-1 text-white/30 text-xs mt-4">
                    <!-- 线 -->
                    <div class="mt-1 border-t w-10" v-if="showCount < item.replies?.length"></div>
                    <!-- 展开更多回复 -->
                    <span class="flex cursor-pointer hover:text-white/80" @click="getMore"
                        v-if="showCount < item.replies?.length">展开更多回复<IconChevronDown></IconChevronDown></span>
                    <!-- 收起 -->
                    <span class="flex cursor-pointer" @click="foldUp">收起<IconChevronUp></IconChevronUp></span>
                </div>
            </div>
            <div v-if="hide">
                <div class="text-white/30">该评论已被隐藏</div>
                <div class="flex mt-2 justify-start gap-3 items-center text-white/60">
                    <div class="flex items-center gap-1 cursor-pointer hover:text-white" @click="">
                        <IconLikeHeart></IconLikeHeart>
                        {{ item.likes }}
                    </div>
                    <div class="flex items-center cursor-pointer hover:text-white">
                        <IconEyeClosedSolid @click="hideComment" :style="{ color: '#E91E63' }"></IconEyeClosedSolid>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { type CommentItem } from '@/types';
import { IconForward, IconLikeHeart, IconComment, IconEyeClosedSolid, IconChevronDown, IconMore, IconChevronUp } from '@kousum/semi-icons-vue';
import { computed, h, ref } from 'vue';
import PopoverContent from '../layout/PopoverContent.vue';
import { ToolType } from '@/enum';
import { useCopyContent} from '@/composables';
import { Popover } from '@kousum/semi-ui-vue';
const { CopyContent } = useCopyContent()
const props = defineProps<{
    item: CommentItem
}>()
const showCount = ref(0)//当前展开到第几条2级评论了
const show2 = ref(false)//是否展开了二级评论
const showed = ref(false)//是否展开过二级评论
const hide = ref(false)//评论是否被折叠/隐藏(不喜欢)
const animate = ref(false)//控制点赞时触发animate类,因而触发动画
const visibleReplies = computed(() =>
    props.item.replies?.slice(0, showCount.value)
);
const gengduoContent = h(PopoverContent, { toolType: ToolType.GengDuo, CommentContent: props.item.content })
const getMore = () => {//第一次展开3条
    //如果没有展开过,第一次就展开三条
    if (!showed.value) {
        show2.value = true
        showed.value = true
        showCount.value += 3
    }//如果展开过且当前收起来了,就直接展开,不加评论数量
    else if (showed.value && !show2.value) {
        show2.value = true
        console.log(2)
    }//如果展开过且当前正在展开,那就一次增加10条
    else if (showed.value && show2.value) {
        showCount.value += 10
        console.log(3)
    }
    if (props.item.replies && showCount.value >= props.item.replies.length) {
        props.item.moreReplies = false;
        showCount.value = props.item.replies.length//超出了最大数量,就把展示数量改为最大数量
    }
}
const foldUp = () => {
    show2.value = false
    props.item.moreReplies = true
}
const likeComment = () => {
    if (props.item.isLiked) {
        props.item.likes -= 1
        animate.value = false
    } else {
        props.item.likes += 1
        animate.value = true; // 触发动画
    }
    props.item.isLiked = !props.item.isLiked
}
const hideComment = () => {
    if (!hide.value && props.item.isLiked) {
        likeComment()
    }
    hide.value = !hide.value

}
</script>
<style>
.heart-icon.animate {
    animation: pop 0.3s forwards;
    /* 动画定义在这个类里面.只有点赞的时候才会触发这个类animate.value = true,因而触发动画 */
}

@keyframes pop {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.3);
    }

    100% {
        transform: scale(1);
    }
}
</style>