import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ElementUI from 'element-ui';
// import "tailwindcss/tailwind.css"
import 'element-ui/lib/theme-chalk/index.css';
import '@/style/index.css'
// Vue.config.productionTip = false
import i18n from './lang';
import http from "@/api/axios";
import dayjs from 'dayjs';
Vue.prototype.$http = http;
Vue.prototype.$dayjs = dayjs;
var utc = require("dayjs/plugin/utc");
dayjs.extend(utc);
Vue.directive('clickoutside', {
  bind(el, binding) {
    el.clickOutsideEvent = function(event) {
      if (!(el == event.target || el.contains(event.target))) {
        binding.value(event);
      }
    };
    document.body.addEventListener('click', el.clickOutsideEvent);
  },
  unbind(el) {
    document.body.removeEventListener('click', el.clickOutsideEvent);
  }
});
Vue.use(ElementUI);
new Vue({
  router,
  store,
  i18n,
  render: h => h(App)
}).$mount('#app')
