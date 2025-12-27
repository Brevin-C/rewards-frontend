<template>
  <header class="w-full h-16 bg-titan-dark border-b border-titan-border sticky top-0 z-50">
    <div class="max-w-[1440px] mx-auto px-4 md:px-6 h-full flex items-center justify-between">
      <div class="flex items-center space-x-12">
        <div class="flex items-center space-x-2 cursor-pointer">
          <div class="w-8 h-8 bg-titan-primary rounded-lg flex items-center justify-center">
            <img src="../assets//test4-img/128.png">
            <!-- <svg
              xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="lucide lucide-triangle w-5 h-5 text-white fill-current" aria-hidden="true">
              <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
            </svg> -->
          </div><span class="text-white font-bold text-lg tracking-wide">Titan FIL</span>
        </div>
        <nav class="hidden md:flex items-center space-x-1 h-full">
          <button @click="tabid(1, '/')" :class="$route.path == '/' ? 'text-white' : ''"
            class="relative px-3 py-2 text-sm font-medium transition-colors duration-200 text-titan-muted hover:text-white">
            {{ $t("账户总览") }}
            <div v-if="$route.path == '/'"
              class="absolute bottom-0 left-0 w-full h-[2px] bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.8)]">
            </div>
          </button><button @click="tabid(2, '/Status')" :class="$route.path == '/Status' || $route.path == '/nodeDetails'
            ? 'text-white'
            : ''
            "
            class="relative px-3 py-2 text-sm font-medium transition-colors duration-200 text-titan-muted hover:text-white">
            {{ $t("节点详情") }}
            <div v-if="$route.path == '/Status'"
              class="absolute bottom-0 left-0 w-full h-[2px] bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.8)]">
            </div>
          </button><button @click="tabid(3, '/Calculation')"
            :class="$route.path == '/Calculation' ? 'text-white' : ''"
            class="relative px-3 py-2 text-sm font-medium transition-colors duration-200 text-titan-muted hover:text-white">
            {{ $t("TWAP计算模型") }}
            <div v-if="$route.path == '/Calculation'"
              class="absolute bottom-0 left-0 w-full h-[2px] bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.8)]">
            </div>
          </button><button @click="RunNodeClick"
            class="relative px-3 py-2 h-full flex items-center text-sm font-medium transition-colors hover:text-white text-titan-muted">
            {{ $t("节点教程") }}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="lucide lucide-external-link w-3 h-3 ml-1" aria-hidden="true">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </button>
        </nav>
      </div>
      <div class="hidden md:flex items-center space-x-6">
        <div class="relative hidden lg:block" v-if="$route.path == '/'">
          <input :placeholder="$t('请输入节点ID')"
            class="s-input bg-titan-card border-solid rounded-full border border-titan-border text-sm text-white  pl-10 pr-4 py-1.5 focus:outline-none focus:border-titan-primary w-64 transition-colors placeholder-titan-muted"
            type="text" @keydown.enter="searchClick" v-model="searchValue" /><svg xmlns="http://www.w3.org/2000/svg"
            @click="searchClick" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-search absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-titan-muted"
            aria-hidden="true">
            <path d="m21 21-4.34-4.34"></path>
            <circle cx="11" cy="11" r="8"></circle>
          </svg>
        </div>
        <div class="flex items-center space-x-6 text-sm text-titan-muted">
          <button @click="WebsiteClick" class="hover:text-white transition-colors flex items-center space-x-1">
            <span>{{ $t("Titan官网") }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" class="lucide lucide-chevron-down w-3 h-3" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg></button>
          <!-- <button @click="changeLang"
            class="hover:text-white transition-colors flex items-center space-x-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="lucide lucide-globe w-4 h-4" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
              <path d="M2 12h20"></path>
            </svg><span>{{ $t("lang") }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" class="lucide lucide-chevron-down w-3 h-3" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg></button> -->
          <div class="hidden md:block relative"><button
            v-clickoutside="outside"
            @click="showLang = !showLang"
              class="flex items-center space-x-1 text-sm transition-colors hover:text-white"><svg
                xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-globe w-4 h-4" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                <path d="M2 12h20"></path>
              </svg><span>{{ $i18n.locale == 'zh' ? '中文' : 'English' }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                :class="showLang ? 'rotate-180' : ''"
                class="lucide lucide-chevron-down w-3 h-3 transition-transform duration-200"
                aria-hidden="true">
                <path d="m6 9 6 6 6-6"></path>
              </svg></button>
            <div
              v-if="showLang"
              class="absolute top-full right-0 mt-3 w-32 bg-[#1F2229] border border-titan-border rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
              <button
                @click="changeLang('zh')"
                :class="$i18n.locale == 'zh' ? '!text-titan-primary !bg-titan-primary/15' : ''"
                class="w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between text-titan-muted hover:text-white hover:bg-white/5"><span>中文</span><svg
                  v-if="$i18n.locale == 'zh'"
                  xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                  class="lucide lucide-check w-3.5 h-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5"></path>
                </svg></button><button
                :class="$i18n.locale == 'en' ? '!text-titan-primary !bg-titan-primary/5' : ''"
                @click="changeLang('en')"
                class="w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between text-titan-muted hover:text-white hover:bg-white/5"><span>English</span>
              <svg
                  v-if="$i18n.locale == 'en'"
                  xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                  class="lucide lucide-check w-3.5 h-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5"></path>
                </svg></button>
            </div>
          </div>
          <button @click="login" v-if="!token"
            class="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer">
            <span>{{ $t("管理后台") }}</span><span class="text-xs">→</span>
          </button>
          <div class="flex items-center space-x-3 pl-4 border-l border-titan-border"><button v-if="token"
              @click="tabid(4, '/walletManagement')"
              class="flex items-center space-x-2 bg-titan-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95 group"><svg
                xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-layout-dashboard w-4 h-4 group-hover:scale-110 transition-transform"
                aria-hidden="true">
                <rect width="7" height="9" x="3" y="3" rx="1"></rect>
                <rect width="7" height="5" x="14" y="3" rx="1"></rect>
                <rect width="7" height="9" x="14" y="12" rx="1"></rect>
                <rect width="7" height="5" x="3" y="16" rx="1"></rect>
              </svg><span>{{ $t("管理后台") }}</span></button><button v-if="token" @click="logout"
              class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors"
              :title="$t('退出登录')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-log-out w-4 h-4" aria-hidden="true">
                <path d="m16 17 5-5-5-5"></path>
                <path d="M21 12H9"></path>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              </svg></button></div>
          <!-- <button @click="login"
            class="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer">
            <span>管理后台</span><span class="text-xs">→</span>
          </button>
          <button @click="tabid(4, '/walletManagement')"
            class="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer">
            <span>管理后台</span><span class="text-xs">→</span>
          </button> -->
        </div>
      </div>
      <button @click="showMenu = true" v-if="!showMenu"
        class="md:hidden text-titan-muted hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg"
          width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu w-6 h-6" aria-hidden="true">
          <path d="M4 5h16"></path>
          <path d="M4 12h16"></path>
          <path d="M4 19h16"></path>
        </svg></button>
      <button @click="showMenu = false" v-if="showMenu"
        class="md:hidden text-titan-muted hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg"
          width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x w-6 h-6" aria-hidden="true">
          <path d="M18 6 6 18"></path>
          <path d="m6 6 12 12"></path>
        </svg></button>
    </div>
    <div v-if="showMenu" @click="showMenu = false"
      class="absolute top-16 left-0 w-full bg-titan-dark border-b border-titan-border shadow-2xl md:hidden animate-in slide-in-from-top-2 duration-200">
      <div class="flex flex-col p-4 space-y-4"><button @click="tabid(1, '/')"
          :class="$route.path == '/' ? 'bg-titan-primary/10 text-titan-primary' : ''" class="text-left py-2 px-2 text-base font-medium rounded-lg transition-colors
                    text-titan-muted hover:bg-titan-card
                  ">{{ $t("账户总览") }}</button><button @click="tabid(2, '/Status')"
          :class="$route.path == '/Status' ? 'bg-titan-primary/10 text-titan-primary' : ''" class="text-left py-2 px-2 text-base font-medium rounded-lg transition-colors
                    text-titan-muted hover:bg-titan-card
                  ">{{ $t("节点详情") }}</button><button @click="tabid(3, '/Calculation')"
          :class="$route.path == '/Calculation' ? 'bg-titan-primary/10 text-titan-primary' : ''" class="text-left py-2 px-2 text-base font-medium rounded-lg transition-colors
                    text-titan-muted hover:bg-titan-card
                  ">{{ $t("TWAP计算模型") }}</button><button  @click="RunNodeClick" class="text-left py-2 px-2 text-base font-medium rounded-lg transition-colors
                    text-titan-muted hover:bg-titan-card
                  ">{{ $t("节点教程") }}</button>
        <div class="border-t border-titan-border my-2"></div><button @click="WebsiteClick"
          class="flex items-center justify-between text-titan-muted py-2 px-2"><span>{{ $t("Titan官网") }}</span><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-external-link w-4 h-4" aria-hidden="true">
            <path d="M15 3h6v6"></path>
            <path d="M10 14 21 3"></path>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          </svg></button>
        <button @click="changeLang()"
          class="flex items-center justify-between text-titan-muted py-2 px-2">
          <div class="flex items-center space-x-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" class="lucide lucide-globe w-4 h-4" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
              <path d="M2 12h20"></path>
            </svg><span>{{ $t('lang') }}</span></div>
            <!-- <span
            class="text-xs border border-titan-border px-2 py-0.5 rounded"> {{ $i18n.locale == 'en' ? 'en' : 'zh_cn' }}</span> -->
        </button>
        <button v-if="!token" @click="login"
          class="w-full mt-2 bg-titan-primary hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors shadow-lg shadow-blue-500/20">管理后台</button>
        <button v-else @click="tabid(4, '/walletManagement')"
          class="w-full mt-2 bg-titan-primary hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors shadow-lg shadow-blue-500/20">管理后台</button>
        <button @click="logout" v-if="token"
          class="w-full flex items-center justify-center space-x-2 bg-[#1F2229] text-red-400 px-4 py-3 rounded-lg text-sm font-medium"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-log-out w-4 h-4" aria-hidden="true">
            <path d="m16 17 5-5-5-5"></path>
            <path d="M21 12H9"></path>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          </svg><span>退出登录</span></button>
      </div>
    </div>
  </header>

  <!-- </header> -->
</template>

<script>
import { mapMutations, mapState } from "vuex";
export default {
  data() {
    return {
      searchValue: '',
      showMenu: false,
      showLang: false
    };
  },
  components: {},
  computed: {
    ...mapState(["token"]),
    address() {
      return this.$store.state.address;
    },
  },
  watch: {
    token(n) { },
  },
  methods: {
    ...mapMutations(["setAddress", "setToken", "loginOut"]),
    outside() {
      this.showLang = false;
    },
    async searchClick() {
      if (!this.searchValue)
        return this.$message.error(this.$t("请输入节点ID"));
      try {
        await this.$http.get(
          "/api/network/node_info?node_id=" + this.searchValue,
          {
            message: false,
          }
        );
        this.find = false;
        this.$router.push("/Status?text=" + this.searchValue);
        this.searchValue = "";
      } catch {
        this.find = true;
        this.$message.error(this.$t("信息未找到，请输入正确的节点ID"));
      }
      // this.$router.push("/nodeDetails?node_id=" + this.searchValue);
    },
    changeLang(lang) {
      console.log(lang)
      if (lang) {
        if (lang == this.$i18n.locale) return
        this.$i18n.locale = lang;
        localStorage.webLang = lang;
        return
      }
      this.$i18n.locale = this.$i18n.locale == "zh" ? "en" : "zh";
      localStorage.webLang = this.$i18n.locale;
    },
    WebsiteClick() {
      window.open("https://titannet.io/");
    },
    logout() {
      this.$store.commit("loginOut");
      this.$router.push("/");
    },
    RunNodeClick() {
      if (this.$i18n.locale == "zh") {
        window.open(
          "https://titannet.gitbook.io/titan-network-cn/4-ce-jia-li-le-ce-shi-wang/zi-yuan-can-yu-zhi-nan"
        );
      } else {
        window.open(
          "https://titannet.gitbook.io/titan-network-en/galileo-testnet/participation-guide"
        );
      }
    },
    tabid(n, url) {
      this.tabcolor = n;
      this.$router.push(url);
    },
    goHome() {
      this.$router.push("/");
    },
    goLogin() {
      this.$router.push("/login");
    },
    login() {
      if (!this.token) return this.$router.push("/login");
      this.$router.push("/center");
    },
    mounted() { },
  },
};
</script>
<style scoped lang="less">
@media (max-width: 1280px) {
  .w-64 {
    width: 12rem;
  }
}
.s-input:focus + svg{
  color: rgb(0 122 255 / var(--tw-border-opacity, 1));
}
</style>