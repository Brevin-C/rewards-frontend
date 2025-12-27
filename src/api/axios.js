import axios from 'axios'
import { Message } from 'element-ui';
import store from "@/store/index";
import i18n from '@/lang';
axios.defaults.baseURL = process.env.NODE_ENV == 'development' ? '/' : 'https://fil-api-test.titannet.io/';
axios.interceptors.request.use(config => {
  config.headers.lang = localStorage.webLang == 'zh' ? 'cn' : 'en';
  if (store.state.token) {
    config.headers.Authorization = "Bearer" + " " + store.state.token;
  }
  return config;
},
  err => {
    return Promise.reject(err)
  }
)
axios.interceptors.response.use(function (response) {
  if (response.data.jigsawImageBase64) {
    return response.data
  }
  if (response.data.code === 0) {
    return response.data.data
  } else {
    if (response.config?.params?.message === false) return Promise.reject(response.data)

    Message.closeAll()
    Message.error(response.data.msg)
    return Promise.reject(response.data)
  }
}, function (err) {
  if (err.response?.status === 401) {
    store.commit('loginOut')
  } else {
    Message.error(i18n.t('服务器错误'));
  }
  return Promise.reject(err)
})
export default {
  get(url, params) {
    return axios({ method: "get", url, params });
  },
  post(url, data, params = {}) {
    return axios({ method: "post", url, data, params });
  },
  put(url, data, params = {}) {
    return axios({ method: "put", url, data, params });
  },

};