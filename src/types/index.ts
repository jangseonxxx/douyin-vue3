// src/types/index.ts
export type CommentItem = {
    level:1|2
    commentID:string
    avatar: string
    nickname: string
    time: string
    likes: number
    isLiked:boolean
    content: string
    moreReplies: boolean
    replies?: CommentItem[]
}
export type VideoItem = {
    id: number;
    url: string;//视频地址
    poster: string;//视频封面
    avator: string;//头像
    author: string;
    title: string;       // 视频名
    description: string; // 视频介绍/Tag
    isLiked: boolean;
    likes: number;
    comments: number;
    collect:number;
    shares: number;
    commentList:CommentItem[]
}
