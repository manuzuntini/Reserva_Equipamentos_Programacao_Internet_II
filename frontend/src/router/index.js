import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../api/auth'

const EquipmentList = () => import('../pages/EquipmentList.vue')
const EquipmentCrud = () => import('../pages/EquipmentCrud.vue')
const Sobre = () => import('../pages/Sobre.vue')
const Login = () => import('../pages/Login.vue')
const Register = () => import('../pages/Register.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: { name: 'listagem' } },
    { path: '/listagem', name: 'listagem', component: EquipmentList },
    { path: '/crud', name: 'crud', component: EquipmentCrud, meta: { requiresAuth: true } },
    { path: '/login', name: 'login', component: Login },
    { path: '/cadastro', name: 'cadastro', component: Register },
    { path: '/sobre', name: 'sobre', component: Sobre },
    { path: '/:pathMatch(.*)*', redirect: { name: 'listagem' } },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if ((to.name === 'login' || to.name === 'cadastro') && isAuthenticated()) {
    return { name: 'crud' }
  }
})

export default router
