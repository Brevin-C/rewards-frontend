import Vue from 'vue'
import Vuex from 'vuex'
import createPersistedstate from 'vuex-persistedstate'
import router from '@/router';
Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    token: '',
    address: '', //登录地址
  },
  getters: {
  },
  mutations: {
    loginOut(state) {
      state.token = '';
      state.address = '';
      router.push('/')
    },
    login(state, data) {
      state.token = data.token;
      state.address = data.address;
    }
  },
  actions: {
  },
  plugins: [
    createPersistedstate({
      key: 'userStore',
      paths: ['address', 'token']
    })
  ],
  modules: {
  }
})
