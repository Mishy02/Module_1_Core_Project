import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router

// import { createRouter, createWebHistory } from 'vue-router'
// import Dashboard from '@/views/Dashboard.vue'
// import Employees from '@/views/Employees.vue'
// // ... other imports

// const router = createRouter({
//   history: createWebHistory(),
//   routes: [
//     { path: '/', component: Dashboard },
//     { path: '/employees', component: Employees },
//     // ... other routes
//   ]
// })