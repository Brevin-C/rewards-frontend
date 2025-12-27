import Vue from 'vue'
import VueI18n from 'vue-i18n'
import zh from './zh'
import en from './en'
// import store from '@/store'
import enLocale from 'element-ui/lib/locale/lang/en'
import zhLocale from 'element-ui/lib/locale/lang/zh-CN'
import ElementLocale from 'element-ui/lib/locale';
Vue.use(VueI18n)
const messages = {
    zh: {
        ...zh,
        ...zhLocale
    },
    en: {
        ...en,
        ...enLocale
    }
}
let lang = localStorage.webLang || 'en';
const i18n = new VueI18n({
    messages,
    locale: lang,
    silentFallbackWarn: true, // 抑制警告
})
ElementLocale.i18n((key, value) => i18n.t(key, value))
export default i18n