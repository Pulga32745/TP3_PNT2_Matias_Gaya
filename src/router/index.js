import { createRouter, createWebHistory } from 'vue-router'
import FormView from '@/views/FormView.vue'
import UsuariosView from '@/views/UsuariosView.vue'

const routes = [
  { path: '/', redirect: '/form' },
  { path: '/form', component: FormView, name: 'Form' },
  { path: '/usuarios', component: UsuariosView, name: 'Usuarios' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
