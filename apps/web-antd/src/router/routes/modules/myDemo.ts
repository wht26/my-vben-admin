import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-grid', // V5 推荐使用 lucide 图标
      order: 10,
      title: '我的测试菜单',
    },
    name: 'MyDemo',
    path: '/my-demo',
    children: [
      {
        name: 'MyDemoPage',
        path: 'index',
        meta: {
          title: '测试页面1',
        },
        // 【核心修改】使用官方最新的 #/ 别名！
        component: () => import('#/views/my-demo/index.vue'),
      },
    ],
  },
];

export default routes;
