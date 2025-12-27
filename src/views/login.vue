<template>
  <div class="min-h-screen bg-[#020408] relative font-sans flex flex-col overflow-hidden perspective-1000">
    <div class="absolute inset-0 bg-gradient-to-b from-[#0B0F19] to-[#020408] z-0"></div>
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vh] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none">
    </div>
    <div
      class="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[1px] bg-gradient-to-r from-transparent via-blue-400/20 to-transparent blur-[1px] pointer-events-none">
    </div>
    <div
      class="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[100px] bg-blue-600/5 blur-[50px] rounded-[100%] pointer-events-none">
    </div><canvas ref="canvasRef" class="absolute inset-0 z-0 pointer-events-none" width="1920" height="170"></canvas>
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-0">
    </div>
    <header class="absolute top-0 w-full px-6 py-5 flex justify-between items-center z-20">
      <div class="flex items-center space-x-3 cursor-pointer" @click="goHome">
        <div class="w-12 h-12 bg-titan-primary rounded-lg flex items-center justify-center">
          <img src="../assets/test4-img/128.png">
        </div><span
          class="text-white font-medium text-base tracking-wide opacity-90 hover:opacity-100 transition-opacity">Titan
          FIl</span>
      </div><button @click="changeLang"
        class="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm"><svg
          xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
          class="lucide lucide-globe w-4 h-4" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
          <path d="M2 12h20"></path>
        </svg><span>{{ $t("lang") }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
          stroke-linejoin="round" class="lucide lucide-chevron-down w-3 h-3" aria-hidden="true">
          <path d="m6 9 6 6 6-6"></path>
        </svg></button>
    </header>
    <div class="flex-grow flex items-center justify-center relative z-10 px-4">
      <div class="perspective-1000">
        <div
          class="w-full max-w-[640px] bg-[#101216]/60 backdrop-blur-xl border border-[#1F2229]/50 rounded-2xl p-10 flex flex-col items-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] relative overflow-hidden group transition-transform duration-100 ease-out"
          style="transform: perspective(1000px) rotateX(0deg) rotateY(0deg);">
          <div
            class="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/20 blur-[60px] rounded-full pointer-events-none opacity-60 mix-blend-screen">
          </div>
          <div
            class="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/20 blur-[60px] rounded-full pointer-events-none opacity-60 mix-blend-screen">
          </div>
          <div
            class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-[#007AFF]/30 transition-all duration-700">
          </div>
          <div class="mb-6 relative z-10">
            <div class="w-12 h-12 bg-titan-primary rounded-lg flex items-center justify-center">
              <img src="../assets/test4-img/128.png">
            </div>
            <div class="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full"></div>
          </div>
          <h1 class="text-3xl font-bold text-white mb-3 tracking-wide text-center relative z-10">{{ $t("登录") }}</h1>
          <p class="text-gray-400 text-sm mb-10 tracking-wide text-center relative z-10">{{ $t("连接您的钱包以继续") }}</p>
          <button @click="login"
            class="relative z-10 w-auto min-w-[320px] px-6 bg-[#1A1C21]/80 hover:bg-[#202228] border border-orange-500/20 hover:border-orange-500/40 text-white rounded-lg h-14 flex items-center justify-center transition-all duration-300 group shadow-lg hover:shadow-orange-500/5 backdrop-blur-sm overflow-hidden"><svg
              viewBox="0 0 32 32" class="w-6 h-6 mr-3">
              <path fill="#E17726"
                d="M29.23 11.23L24.8 1.83a.53.53 0 00-.7-.25l-7.7 3.32-7.7-3.32a.53.53 0 00-.7.25L3.6 11.23a1.5 1.5 0 00.32 1.63l7.92 8.16 4.54 4.69 4.54-4.69 7.92-8.16a1.5 1.5 0 00.39-1.63z">
              </path>
              <path fill="#E2761B" d="M27.05 10.9L23.4 3.02l-7.02 3.03v15.2l6.23-6.44 4.44-3.9z"></path>
              <path fill="#E4761B" d="M4.95 10.9l3.65-7.88 7.02 3.03v15.2l-6.23-6.44-4.44-3.9z"></path>
              <path fill="#D7C1B3" d="M10.66 14.86L16.38 21.2l5.72-6.34-5.72-2.13-5.72 2.13z"></path>
              <path fill="#233447" d="M10.66 14.86l5.72 2.13v4.22l-5.72-6.35zM22.1 14.86l-5.72 2.13v4.22l5.72-6.35z">
              </path>
              <path fill="#CD6116"
                d="M10.15 13.06l-2.02 3.2 4.44 2.3-2.42-5.5zM21.85 13.06l-2.02 3.2-4.44 2.3 2.42-5.5z"></path>
              <path fill="#E4751F"
                d="M10.66 14.86L16 6.05V2.8L8.6 5.98l2.06 8.88zM21.34 14.86L16 6.05V2.8l7.4 3.18-2.06 8.88z"></path>
              <path fill="#F6851B" d="M21.1 14.4l-5.1 1.9-5.1-1.9L16 5.8l5.1 8.6z"></path>
            </svg><span class="font-medium tracking-wide group-hover:text-orange-50 transition-colors">{{$t('MetaMask 钱包登录')}}</span>
            <div
              class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000">
            </div>
          </button>
          <div @click="createMetaMask" class="mt-8 text-sm flex items-center space-x-2 relative z-10"><span
              class="text-gray-500">{{ $t("没有钱包?") }}</span><button
              class="text-[#007AFF] hover:text-[#3B82F6] transition-colors font-medium hover:underline">{{ $t("立即创建")
              }}</button>
          </div>
        </div>
      </div>
    </div>
    <div class="absolute bottom-8 right-8 z-20"><button
        class="w-12 h-12 bg-[#00D67D] hover:bg-[#00C070] text-black rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 group"><span
          class="font-bold text-xl relative z-10">?</span>
        <div
          class="absolute inset-0 bg-white/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity">
        </div>
      </button></div>
  </div>
</template>
<script>
import { mapMutations } from "vuex";
import store from "@/store";
import { Message } from "element-ui";
import chain from "../wallet/metamask.js";
import Web3 from "web3";
export default {
  data() {
    return {
      isMetamask: !!window.ethereum?.isMetaMask, //是否安装metamask
    };
  },
  mounted() {
    const canvas = this.$refs.canvasRef;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    // --- 1. Background Stars (Universe Effect) ---
    const stars = [];
    const starCount = 150;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.8 + 0.1,
        speed: Math.random() * 0.15 + 0.02
      });
    }

    // --- 2. 3D Sphere Particles Initialization ---
    const spherePoints = [];
    const numSpherePoints = 1200;
    const sphereRadius = Math.min(w, h) * 0.35;

    for (let i = 0; i < numSpherePoints; i++) {
      const y = 1 - (i / (numSpherePoints - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 2.39996323 * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      spherePoints.push({
        x: x * sphereRadius,
        y: y * sphereRadius,
        z: z * sphereRadius
      });
    }

    let sphereRotationY = 0;
    let sphereRotationX = 0;

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      stars.forEach((star) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(220, 235, 255, ${star.alpha * 0.7})`;
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        if (Math.random() > 0.995) {
          star.alpha = Math.random() * 0.8 + 0.1;
        }

        star.y -= star.speed;
        if (star.y < 0) {
          star.y = h;
          star.x = Math.random() * w;
        }
      });

      const centerX = w / 2;
      const centerY = h / 2;

      sphereRotationY += 0.002;
      sphereRotationX += 0.0005;

      spherePoints.forEach(pt => {
        let x1 = pt.x * Math.cos(sphereRotationY) - pt.z * Math.sin(sphereRotationY);
        let z1 = pt.x * Math.sin(sphereRotationY) + pt.z * Math.cos(sphereRotationY);

        let y1 = pt.y * Math.cos(sphereRotationX) - z1 * Math.sin(sphereRotationX);
        let z2 = pt.y * Math.sin(sphereRotationX) + z1 * Math.cos(sphereRotationX);

        const fov = 1000;
        const scale = fov / (fov + z2);

        const x2d = x1 * scale + centerX;
        const y2d = y1 * scale + centerY;

        const alpha = Math.max(0.1, (scale - 0.6) * 2);

        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 122, 255, ${alpha})`;
        const size = Math.max(0.5, scale * 1.2);

        ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);

    const handleResize = () => {
      if (canvas) {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  },
  methods: {
    ...mapMutations(["login"]),
    changeLang(e) {
      this.$i18n.locale = this.$i18n.locale == "zh" ? "en" : "zh";
      localStorage.webLang = this.$i18n.locale;
    },
    async sign(p, addr, type) {
      const web3 = new Web3(p);
      try {
        const text = await this.$http.post('/api/network/verify_code', {
          wallet: addr,
          type: 0,
        })
        const sign = await web3.eth.personal.sign(
          web3.utils.utf8ToHex(text.verify_code),
          addr
        );
        const res = await this.$http.post('/api/network/login', {
          wallet: addr,
          sign: sign,
          type: 2,
          public_key: sign,
        })
        this.$store.commit("login", {
          token: res.token,
          address: addr,
        });
        this.$router.push("/walletManagement");
      } catch { }

    },
    goHome() {
      this.$router.push("/");
    },
    createMetaMask() {
      window.open('https://metamask.io/')
    },
    async login() {
      if (!this.isMetamask) return window.open("https://metamask.io/");
      try {
        await window.myProvider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: chain.chainId }],
        });
        const res = await window.myProvider.request({
          method: "eth_requestAccounts",
        });
        this.sign(window.myProvider, res[0], "metamask");
      } catch (err) {
        if (err?.message.includes('MetaMask is not connected/installed')) return window.open("https://metamask.io/");
        if (err.code === 4902) {
          try {
            await window.myProvider.request({
              method: "wallet_addEthereumChain",
              params: [chain],
            });
            const res = await window.myProvider.request({
              method: "eth_requestAccounts",
            });
            this.sign(window.myProvider, res[0], "metamask");
          } catch (err) { }
        }
      }
    },
  },
};
</script>
<style lang="less" scoped></style>
