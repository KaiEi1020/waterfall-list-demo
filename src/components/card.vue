<script setup lang="ts">
import { withDefaults, computed } from 'vue';
import type { ContentItem } from '../types';

const props = withDefaults(defineProps<{ data: ContentItem; width?: number }>(), { width: 360 });
const emit = defineEmits<{ (e: 'load'): void }>();

const likeText = computed(() => {
    return (typeof props.data.likeCount === 'number' && props.data.likeCount > 0) ? props.data.likeCount : ' 赞';
});
</script>

<template>
    <div class="content-card2">
        <!-- 图片/视频区域 -->
        <div class="media">
            <img :src="data.articleCoverPicture" class="img" mode="widthFix" @load="emit('load')" @error="emit('load')"></img>
            <img v-if="data.articleShape === 3" class="play-btn" src="https://cdn.zsdx.cn/lego/skeleton/play-btn.png" mode="aspectFill" />
        </div>

        <!-- 标题区域 -->
        <div class="title">
            <span class="title-text">{{ data.articleTitle }}</span>
        </div>

        <div class="user">
            <img class="user-avatar" :src="data.headImage" mode="aspectFill"></img>
            <span class="user-name">{{ data.publisherName }}</span>
            <div class="like-count">
                <img class="like-icon" src="/heart.svg" />
                <span class="like-text">{{ likeText }}</span>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.content-card2 {
    width: 360px;
    display: flex;
    overflow: hidden;
    margin-bottom: 10px;
    border-radius: 16px;
    background: #ffffff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
    flex-direction: column;

    .media {
        position: relative;
        display: flex;
        overflow: hidden;
        width: 100%;
        min-height: 0;

        .img {
            width: 100%;
            border-radius: 16px;
        }
    }

    .play-btn {
        position: absolute;
        top: 18px;
        right: 18px;
        width: 36px;
        height: 36px;
    }

    .title {
        padding: 18px 18px 0;

        .title-text {
            display: -webkit-box;
            overflow: hidden;
            text-overflow: ellipsis;
            color: #2B3133;
            font-size: 26px;
            font-weight: 500;
            line-height: 36px;
            -webkit-line-clamp: 2;
            word-break: break-all;
            -webkit-box-orient: vertical;
        }
    }

    .user {
        display: flex;
        align-items: center;
        overflow: hidden;
        width: 100%;
        height: 68px;
        padding: 18px 18px 24px;
        padding: 14px;
        box-sizing: border-box;

        .user-avatar {
            box-sizing: border-box;
            width: 40px;
            height: 40px;
            margin-right: 12px;
            border: 1px solid #ffffff;
            border-radius: 50%;
        }

        .user-name {
            overflow: hidden;
            width: 0;
            text-overflow: ellipsis;
            white-space: nowrap;
            color: #576366;
            font-size: 20px;
            font-weight: 400;
            flex: 1;
            flex-grow: 1;
        }

        .like-count {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-left: 8px;

            .like-icon {
                width: 32px;
                height: 32px;
            }

            .like-text {
                color: #576366;
                font-size: 24px;
                line-height: 32px;
            }
        }
    }
}
</style>