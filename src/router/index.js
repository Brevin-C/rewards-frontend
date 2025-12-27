import Vue from 'vue'
import VueRouter from 'vue-router'
import Index from '@/views/index.vue'
import store from '@/store'
import { Message } from 'element-ui'
import i18n from '@/lang';
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'index',
    component: Index
  },
  {
    path: '/login',
    name: 'login',
    component: () => import(/* webpackChunkName: "login" */ '../views/login.vue')
  },
  {
    path: '/walletManagement',
    name: 'walletManagement',
    meta: {
      auth: true
    },
    component: () => import(/* webpackChunkName: "walletManagement" */ '../views/walletManagement.vue')
  },
  // IntegratedRewardCurve
  {
    path: '/Calculation',
    name: 'Calculation',
    component: () => import(/* webpackChunkName: "IntegratedRewardCurve" */ '../views/IntegratedRewardCurve.vue')
  },
  {
    path: '/Status',
    name: 'Status',
    component: () => import(/* webpackChunkName: "nodeSearch" */ '../views/nodeSearch.vue')
  },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})
const VueRouterPush = VueRouter.prototype.push
VueRouter.prototype.push = function push (to) {
  return VueRouterPush.call(this, to).catch(err => err)
}
router.beforeEach((to, from, next) => {
  if (to.meta.auth) {
    if (store.state.token) {
      next()
    } else {
      Message.error(i18n.t('请先登录'))
      next('/')
    }
  } else {
    next()
  }
})
export default router
