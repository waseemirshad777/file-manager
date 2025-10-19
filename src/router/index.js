import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'layout',
      component: () => import('../layout/Layout.vue'),
      children: [
        {
          path: '/folder/:id',
          name: 'folder',
          component: () => import('../components/GridTile.vue')
        }
      ]
    },
  ],
})

export default router
