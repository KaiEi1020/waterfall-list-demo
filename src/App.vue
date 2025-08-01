<script setup lang="ts">
import { ref } from "vue";
import Waterfall from "./components/waterfall.vue";
import Card from "./components/card.vue";

const list = ref([]);
const hasNext = ref(true);
const loading = ref(false);

const genMockData = () => {
  return {
    list: [
      {
        articleId: "1",
        articleCoverPicture: "/001.jpg",
        articleTitle: "真不戳",
        articleShape: 1,
        publisherName: "威尔福风帆",
        headImage: "/014.jpg",
      },
      {
        articleId: "2",
        articleCoverPicture: "/002.jpg",
        articleTitle:
          "坠牛逼的鸡翅我也是吃上了，感谢义父投喂坠牛逼的鸡翅我也是吃上了，感谢义父投喂",
        articleShape: 1,
        publisherName:
          "sdfsdf我饿割发代割发代割发代割发代割发代割割发代割发代发代首",
        headImage: "/014.jpg",
      },
      {
        articleId: "3",
        articleCoverPicture: "/003.jpg",
        articleTitle: "周五放学赶去机场去在大理过个周末",
        articleShape: 3,
        publisherName:
          "sdfsdf我饿割发代割发代割发代割发代割发代割割发代割发代发代首",
        headImage: "/014.jpg",
      },
      {
        articleId: "4",
        articleCoverPicture: "/004.jpg",
        articleTitle: "周五放学赶去机场去在大理过个周末",
        articleShape: 3,
        publisherName: "土巴海尔",
        headImage: "/014.jpg",
      },
      {
        articleId: "5",
        articleCoverPicture: "/005.jpg",
        articleTitle: "周五放学赶去机场去在大理过个周末",
        articleShape: 3,
        publisherName: "杰西卡",
        headImage: "/014.jpg",
      },
      {
        articleId: "6",
        articleCoverPicture:
          "https://cdn-dev.wxhand.com/repo-default-test/xm-merchant/20250725/f207085009457258496.png",
        articleTitle: "周五放学赶去机场去在大理过个周末",
        articleShape: 2,
        publisherName:
          "sdfsdf我饿割发代割发代割发代割发代割发代割割发代割发代发代首",
        headImage: "/014.jpg",
      },
    ],
    hasNext: true,
  };
};

const loadMore = () => {
  loading.value = true;
  setTimeout(() => {
    const data = genMockData();
    list.value = [...list.value, ...data.list];
    hasNext.value = data.hasNext;
    loading.value = false;
  }, 1000);
};
</script>

<template>
  <Waterfall
    :list="list"
    hasImage
    :has-next="hasNext"
    :loading="loading"
    :style="{ padding: '10px' }"
    @load-more="loadMore"
  >
    <template #default="{ data, imageLoaded }">
      <Card :data="data" @load="imageLoaded" />
    </template>
  </Waterfall>
</template>

<style>
html,
body {
  padding: 0;
  margin: 0;
  width: 100%;
  overflow-x: hidden;
  position: relative;
}
</style>
