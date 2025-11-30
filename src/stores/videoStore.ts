import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useStorage } from '@vueuse/core';
import { VideoItem } from '@/types'


export const useVideoStore = defineStore('video', () => {
    // 模拟视频数据
    const videoList = ref<VideoItem[]>([
        {
            id: 1,
            url: 'http://vjs.zencdn.net/v/oceans.mp4', 
            poster: 'https://fastly.picsum.photos/id/576/200/300.jpg?hmac=Uf-okGnisfAphCT3N-WTyzaG-e-r9yvOhY3W43DMWwA',
            avator: 'https://fastly.picsum.photos/id/211/200/200.jpg?hmac=VJ4wl95YuQJMvM_1O83L3nSfTn20OxaVfWe0wNMZrIc',
            author: '九号厅',
            title: '除暴 Caught in Time',
            description: '#电影片段剪辑 #电影 #混剪 #电影 蓦然回首定档 #战争',
            isLiked: false,
            likes: 35,
            comments: 27,
            collect:1000,
            shares: 222,
            commentList: [
                {
                    level: 1,
                    commentID: '1',
                    avatar: 'https://fastly.picsum.photos/id/648/200/200.jpg?hmac=Kb_qhDdDfOGevrbabLvz4Tp3fu-M7DxQE6APqQRnwVw',
                    nickname: '张三',
                    time: '2小时前',
                    likes: 12,
                    isLiked:false,
                    content: '这段电影剪得太棒了！',
                    moreReplies: true,
                    replies: [
                        {
                            level: 2,
                            commentID: '11',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小红',
                            time: '1小时前',
                            likes: 5,
                            isLiked:false,
                            content: '同感，同感！',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '12',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小龙',
                            time: '2小时前',
                            likes: 3,
                            isLiked:false,
                            content: 'bgm也很好听！',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '13',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小权',
                            time: '20:01',
                            likes: 2,
                            isLiked:false,
                            content: '确实,啊啊啊啊啊啊啊啊啊！',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '14',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '嗯呢',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '15',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小黄',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复5',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '16',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复6',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '17',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复7',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '18',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复8！',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '19',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复9',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '110',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复10',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '111',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复11',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '112',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复12',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '113',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复13',
                            moreReplies: false
                        },
                        {
                            level: 2,
                            commentID: '114',
                            avatar: 'https://fastly.picsum.photos/id/515/200/200.jpg?hmac=d6WMJkHOOB7pT-6y_yjHKrJdVp3v17ry6bMzGVuyb68',
                            nickname: '小张',
                            time: '1小时前',
                            likes: 50,
                            isLiked:false,
                            content: '回复14',
                            moreReplies: false
                        },

                    ]
                },
                {
                    level: 1,
                    commentID: '2',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '背景音乐选的也很带感啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '3',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '太厉害了',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '4',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '博主可以出一期教大家如何剪辑的视频吗',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '5',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: 'nb',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '6',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '好想玩三角洲行动',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '7',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: 'ohhhhhhhhhhhhhhhhhh',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '8',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '一键三连了!!',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '9',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '66666666666666666666666666666',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '10',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '好看爱看',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '11',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '阿萨拉小兵!',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '12',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: 'yyds',
                    moreReplies: false
                },
                {
                    level: 1,
                    commentID: '13',
                    avatar: 'https://fastly.picsum.photos/id/534/200/200.jpg?hmac=fFEUULhOfD3o0WvBKAcTIKeSps59JC49BsTEBu5Z3eI',
                    nickname: '李四',
                    time: '3小时前',
                    likes: 8,
                    isLiked:false,
                    content: '我不是李四',
                    moreReplies: false
                }
            ]
        },
        {
            id: 2,
            url: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
            poster: 'https://fastly.picsum.photos/id/317/200/300.jpg?hmac=HdC0gWrND7JkZOjptTsv0Wgbwwbml12B2V7WejQx8Ao',
            avator: 'https://fastly.picsum.photos/id/22/200/200.jpg?hmac=A_6iPTnt4dXFc2T3FQKaATIql7N3Hu_8qGQcdTeBweY',
            author: '极客公园',
            title: '科技早报',
            description: '每日科技新闻速递 #科技 #新闻',
            isLiked: true,
            likes: 10,
            comments: 0,
            collect:19,
            shares: 108,
            commentList: [
            ]
        }
    ]);
    // 音量持久化 (0-1)
    const volume = useStorage('dy-volume', 0.6);
    // 是否静音
    const isMuted = ref(false);
    //是否展示评论区,控制评论抽屉的弹出
    const showComment = ref(false)
    //ta的作品\评论\相关推荐,是哪一个被激活了
    const activeIndex = ref<number>(1)
    //搜索记录
    const searchRecord=ref(['字节跳动','权志龙','bigbang','抖音','tiktok','三角洲行动','金铲铲之战','bigbang20周年','homesweethome','我不是阿萨拉小兵','如何学习前端'])

    return {
        videoList,
        volume,
        isMuted,
        showComment,
        activeIndex,
        searchRecord
    };
}, {
    persist: true//definestore的第三个参数，开启本地持久化，不用手动去设置localstorage了，这个是依赖插件实现的
});

