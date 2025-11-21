// src/types/index.ts

export type VideoItem = {
  id: number;
  url: string;
  poster: string;
  author: string;
  title: string;       // 视频名
  description: string; // 视频介绍/Tag
  isLiked: boolean;
  likes: string;
  comments: string;
  shares: string;
}
