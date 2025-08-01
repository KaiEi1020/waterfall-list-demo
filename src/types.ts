export type ContentItem = {
    articleId?: string;
    articleCoverPicture?: string;
    articleTitle?: string;
    articleShape?: number; // 1 文字、2、图片 3、视频
    likeCount?: number; // 点赞数量
    headImage?: string; // 创建人头像
    publisherName?: string; // 创建人
}   