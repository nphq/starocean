import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import VoucherView from './views/VoucherView.vue'
import DocumentsView from './views/DocumentsView.vue'
import PermissionsView from './views/PermissionsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/vouchers' },
    { path: '/home', name: 'home', component: HomeView, meta: { title: '首页' } },
    { path: '/vouchers', name: 'vouchers', component: VoucherView, meta: { title: '凭证录入' } },
    { path: '/documents', name: 'documents', component: DocumentsView, meta: { title: '单据流' } },
    { path: '/permissions', name: 'permissions', component: PermissionsView, meta: { title: '五档权限' } },
  ],
})

router.afterEach((to) => {
  const title = to.meta.title || '纯 UI 预览'
  document.title = `星海 ERP · ${title}`
})

export default router
