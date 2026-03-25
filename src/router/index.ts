import { createRouter, createWebHistory } from 'vue-router'
import Users from '@/pages/Users.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Users,
    },
    {
      path: '/add-user',
      component: () => import('@/pages/AddUser.vue'),
    }
  ],
})

export default router
