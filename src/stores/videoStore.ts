import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useStorage } from '@vueuse/core';
import { VideoItem } from '@/types';


export const useVideoStore = defineStore('video', () => {
  // 模拟视频数据
  const videoList = ref<VideoItem[]>([
    {
      id: 1,
      url: 'http://vjs.zencdn.net/v/oceans.mp4', // 示例视频
      poster: 'https://i-blog.csdnimg.cn/blog_migrate/6ea0ff2406e2bfccfe9550b82e3d8947.png',
      author: '九号厅',
      title: '除暴 Caught in Time',
      description: '#电影片段剪辑 #电影 #混剪 #电影 蓦然回首定档 #战争',
      isLiked: false,
      likes: '3.5万',
      comments: '372',
      shares: '2304'
    },
    {
      id: 2,
      url: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
      poster: 'https://i-blog.csdnimg.cn/blog_migrate/7d479185a23153fd5a930c0f708e0e66.png',
      author: '极客公园',
      title: '科技早报',
      description: '每日科技新闻速递 #科技 #新闻',
      isLiked: true,
      likes: '1.2w',
      comments: '502',
      shares: '108'
    }
  ]);

  // 音量持久化 (0-1)
  const volume = useStorage('dy-volume', 0.6);
  // 是否静音
  const isMuted = ref(false);

  return {
    videoList,
    volume,
    isMuted
  };
});

