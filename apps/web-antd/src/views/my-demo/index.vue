<script lang="ts" setup>
// 1. 显式导入所有用到的 Ant Design 组件（关键！解决输入框不生效问题）
import { ref } from 'vue';

import { Alert, Button, Input, message } from 'ant-design-vue';

// 2. 响应式数据
const keyword = ref('');
const isSearching = ref(false);

// 模拟商品数据
const productList = [
  { id: 1, name: '苹果 iPhone 15', price: 5999 },
  { id: 2, name: '华为 Mate 60', price: 6999 },
  { id: 3, name: '小米 14', price: 3999 },
  { id: 4, name: '苹果 MacBook Pro', price: 14_999 },
];

// 页面展示数据
const dataList = ref([...productList]);

// 3. 搜索方法
const handleSearch = () => {
  const searchVal = keyword.value.trim();
  if (!searchVal) {
    message.warning('请输入搜索关键词');
    return;
  }

  isSearching.value = true;
  // 模拟接口请求
  setTimeout(() => {
    dataList.value = productList.filter((item) =>
      item.name.toLowerCase().includes(searchVal.toLowerCase()),
    );
    isSearching.value = false;
    message.success(`找到 ${dataList.value.length} 条结果`);
  }, 300);
};

// 4. 重置方法
const handleReset = () => {
  keyword.value = '';
  dataList.value = [...productList];
  message.info('已重置');
};
</script>

<template>
  <div class="p-4">
    <a-card title="商品搜索管理" :bordered="false">
      <!-- 搜索区域：用明确的样式确保输入框可见、可交互 -->
      <div class="flex items-center gap-3 mb-6" style="align-items: center">
        <!-- 关键：显式设置输入框样式，确保可交互 -->
        <Input
          v-model:value="keyword"
          placeholder="请输入商品名称（如：苹果）"
          style="width: 300px; height: 36px; padding: 4px 11px"
          allow-clear
        />
        <Button type="primary" @click="handleSearch" style="height: 36px">
          搜索
        </Button>
        <Button @click="handleReset" style="height: 36px"> 重置 </Button>
      </div>

      <!-- 搜索中提示 -->
      <Alert
        v-if="isSearching"
        message="搜索中..."
        type="info"
        show-icon
        class="mb-4"
      />

      <!-- 商品列表 -->
      <div class="space-y-2">
        <div
          v-for="item in dataList"
          :key="item.id"
          class="py-3 px-2 border-b border-gray-200 dark:border-gray-700"
        >
          <span class="text-lg font-bold mr-6">{{ item.name }}</span>
          <span class="text-lg text-gray-500">价格：¥{{ item.price }}</span>
        </div>

        <!-- 空数据提示 -->
        <div
          v-if="dataList.length === 0 && !isSearching"
          class="py-8 text-center text-gray-400"
        >
          暂无匹配商品
        </div>
      </div>
    </a-card>
  </div>
</template>

<style scoped>
/* 确保暗黑模式下输入框样式正常 */
:deep(.ant-input) {
  background-color: transparent;
}
</style>
