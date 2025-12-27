<template>
  <div id="app" class="min-h-screen flex flex-col font-sans bg-[#0B0C10] transition-colors duration-300"
    :class="$i18n.locale == 'en' ? 'TitanenlishBoxContent' : ''" @mousemove="mousmov" @touchmove="mousmov"
    @touchend="mousup" @mouseup="mousup">
    <myheader v-if="$route.path != '/login' && isLoad" />
    <div class="center">
      <router-view v-if="isRouteAlive" />
    </div>
    <!-- <div class="contact" @mousedown="mousdow" @mouseup="mousup" @touchstart="mousdow" @touchend.stop="mousup"
      @click="contactClick" :style="{
        bottom: contbottom + 'px',
        right: contright + 'px',

      }">
      <div class="contact_box" :class="{ zhcontact: $i18n.locale === 'zh' }" :style="{
        width: contwidth + 'px',
        transition: transition,
      }">
        <img src="@/assets/us.png" alt="">
        <span>{{ $t('支持') }}</span>
      </div>
      <div class="info" v-if="infonumber">{{ infonumber >= 99 ? '99+' : infonumber }}</div>
    </div> -->
    <div @mousedown="mousdow" @mouseup="mousup" @touchstart="mousdow" @touchend.stop="mousup" @click="contactClick"
      style="user-select: none;
    /* 标准语法 */
    -webkit-user-select: none;
    /* Safari/Chrome */
    -moz-user-select: none;
    /* Firefox */
    -ms-user-select: none;" :style="{
      bottom: contbottom + 'px',
      right: contright + 'px',

    }"
      class="fixed cursor-pointer w-14 h-14 bg-titan-primary rounded-full shadow-lg shadow-titan-primary/30 flex items-center justify-center text-white hover:bg-blue-600 transition-transform hover:scale-105 active:scale-95 z-50 group"
      aria-label="Contact Support"><svg xmlns=" http://www.w3.org/2000/svg " width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-message-circle w-7 h-7 fill-current" aria-hidden="true">
        <path
          d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719">
        </path>
      </svg>
      <div class="info" v-if="infonumber">{{ infonumber >= 99 ? '99+' : infonumber }}</div>
    </div>
    <myfooter v-if="$route.path != '/login' && isLoad" />
  </div>
</template>
<script>
import myheader from "@/components/header";
import myfooter from "@/components/footer";
import { MetaMaskSDK } from "@metamask/sdk";
let ismousdown = false;
let startobj = {
  x: 0,
  y: 0
};
let startbottom = 24;
let startright = 24;
let starttime = 0;
let temparr = [];
export default {
  data() {
    return {
      isRouteAlive: true,
      isLoad: false,
      contbottom: 24,
      contright: 24,
      contwidth: 48,
      transition: '200ms linear',
      infonumber: 0,
      useropen: false
    };
  },
  async mounted() {
    let clientid = localStorage.getItem('userclientid')
    if (!clientid) {
      clientid = this.generate32BitHash()
      localStorage.setItem('userclientid', clientid)
    }
    _MIXDESK('clientId', clientid)
    _MIXDESK('getUnreadMsg', (masg) => {
      if (!this.useropen) {
        if (Array.isArray(masg)) {
          let newarr = masg.filter((item) => { return item.from_type === 'agent' })
          temparr = [...temparr, ...newarr]
          console.log(temparr, "temparr")
          let uniqarr = Array.from(
            temparr
              .reduce((map, item) => {
                // 如果Map中还没有这个id，则设置
                if (!map.has(item.id)) {
                  map.set(item.id, item);
                }
                // 如果已经存在，可以选择保留第一个出现的，或者用后面的覆盖前面的
                // 如果想保留最后一个出现的，可以取消下一行的注释：
                // map.set(item.id, item);
                return map;
              }, new Map())
              .values() // 获取Map中所有的值
          );

          // this.infonumber=masg.length
          console.log(uniqarr, "uniqarr")
          this.infonumber = uniqarr.length
        }
      }

    });
    _MIXDESK('beforeCloseWindow', () => {
      this.infonumber = 0
      temparr = []
      this.useropen = false
    });
    const metaMaskSDK = new MetaMaskSDK();
    await metaMaskSDK.init();
    window.myProvider = metaMaskSDK.getProvider();
    setTimeout(() => {
      this.isLoad = true;
    }, 100);
  },
  watch: {
    "$i18n.locale"(n) {
      this.isRouteAlive = false;
      this.$nextTick(() => {
        this.isRouteAlive = true;
      });
    },
  },
  methods: {
    contactClick() {
      if ((Date.now() - starttime) < 300) {
        _MIXDESK('showPanel');
        this.infonumber = 0
        this.useropen = true
        return
        this.adduser()
      }
    },
    generate32BitHash() {
      // 生成32字节（256位）的随机值，转换为十六进制后正好是64字符
      // 但我们只需要32字符，所以取前32字符或者使用更短的字节
      const array = new Uint8Array(16); // 16字节 = 128位，十六进制后为32字符
      crypto.getRandomValues(array);

      return Array.from(array)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    },
    mousdow(e) {
      starttime = Date.now()
      ismousdown = true
      if (!e.touches) {
        startobj = {
          x: e.pageX,
          y: e.pageY
        }
      } else {
        startobj = {
          x: e.touches[0].pageX,
          y: e.touches[0].pageY
        }
      }
      this.transition = 'none'
      if (window.innerWidth > 768) {
        if (this.$i18n.locale === 'en') {
          this.contwidth = 138
        } else {
          this.contwidth = 100
        }
      }
    },
    mousup(e) {
      ismousdown = false
      startbottom = this.contbottom
      startright = this.contright
      this.contwidth = 48
      this.transition = '200ms linear'
    },
    mousmov(e) {
      if (ismousdown) {
        e.preventDefault()
        if (!e.touches) {
          this.contbottom = startbottom - (e.pageY - startobj.y)
          this.contright = startright - (e.pageX - startobj.x)
        } else {
          this.contbottom = startbottom - (e.touches[0].pageY - startobj.y)
          this.contright = startright - (e.touches[0].pageX - startobj.x)
        }
        if (this.contright < 0) {
          this.contright = 0
        }
        if (this.contbottom < 0) {
          this.contbottom = 0
        }
        if (this.contbottom > window.innerHeight - 48) {
          this.contbottom = window.innerHeight - 48
        }
        if (window.innerWidth > 768) {
          //web
          if (this.$store.state.lang === 'en') {
            //英文
            if (this.contright > window.innerWidth - 138) {
              this.contright = window.innerWidth - 138
            }
          } else {
            //中文
            if (this.contright > window.innerWidth - 100) {
              this.contright = window.innerWidth - 100
            }
          }
        } else {
          if (this.contright > window.innerWidth - 48) {
            this.contright = window.innerWidth - 48
          }
        }
      }
    },
    adduser() {
      if (this.$i18n.locale === "en") {
        window.open(
          "https://chat.titannet.io/im/text/1ezy5e.html?lang=en",
          "_blank"
        );
      } else {
        window.open(
          "https://chat.titannet.io/im/text/104eac.html?lang=zh",
          "_blank"
        );
      }
    },
  },
  components: {
    myheader,
    myfooter,
  },
};
</script>
<style lang="less">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  /* 对于某些安卓机型，可能还需要添加以下属性来去除点击时自带的效果 */
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}

body {
  background-color: #0b0c10;
  color: #e2e8f0;
}

input {
  border: none;
  outline: none;
  background: transparent;
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
}

.disabeld {
  pointer-events: none;
}

.el-loading-mask {
  background-color: rgba(255, 255, 255, 0.3) !important;
}

.el-loading-spinner .circular {
  display: inline;
}

.ov1 {
  overflow: hidden; //超出的文本隐藏
  text-overflow: ellipsis; //溢出用省略号显示
  white-space: nowrap; //溢出不换行
}
::-webkit-scrollbar{
  // width: 4px !important;
  height: 8px;  /* 水平滚动条高度 */
}
::-webkit-scrollbar-track{
  // width: 4px !important;
  height: 8px;
}
.edit-input {
  border: 1px solid #1f2229;
}

.paginationboxtest4.paginationboxtest4h5 {
  display: none;
}

.el-pagination__jump {
  color: #94a3b8 !important;
}

.paginationboxtest4 {
  display: flex;
  padding: 20px;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #1f2229;
  background: #0b0c1080;

  .el-pagination.is-background .btn-next,
  .el-pagination.is-background .btn-prev,
  .el-pagination.is-background .el-pager li {
    background-color: #1f2229 !important;
    color: #fff !important;
    font-size: 12px !important;
  }

  .el-pagination.is-background .el-pager li:not(.disabled).active {
    background-color: #007aff !important;
    color: #fff !important;
    font-size: 12px !important;
    border-radius: 2px !important;
  }

  .el-pagination.is-background .btn-next,
  .vis-cont-paginationbox .el-pagination.is-background .btn-prev,
  .vis-cont-paginationbox .el-pagination.is-background .el-pager li {
    font-size: 12px !important;
  }

  .el-pagination button,
  .vis-cont-paginationbox .el-pagination span:not([class*="suffix"]) {
    color: #8d9094 !important;
  }

  .el-pagination__sizes .el-input .el-input__inner:hover {
    border: 1px solid rgba(206, 212, 219, 0) !important;
  }

  .el-pagination__editor.el-input .el-input__inner {
    border-radius: 5px !important;
    color: #fff !important;
    font-size: 12px !important;
    background: #13151a !important;
    border-color: rgba(255, 255, 255, 0.3);
  }

  .el-pagination .el-select .el-input .el-input__inner {
    background: #13151a !important;
    border-radius: 6px !important;
    height: 28px !important;
    color: #dedede !important;
    font-size: 12px !important;
    border: none !important;
  }

  .el-pagination .el-select .el-input {
    background: #13151a !important;
    border-radius: 6px !important;
    height: 28px !important;
  }

  .total-number {
    font-weight: 400;
    font-size: 12px;
    color: #94a3b8;
    line-height: 22px;

    // > span:nth-child(2) {
    //   color: #00f46a !important;
    // }
  }
}

@media (max-width: 768px) {
  .paginationboxtest4 {
    padding: 10px 5px !important;
  }

  .paginationboxtest4.paginationboxtest4pc {
    display: none !important;
  }

  .paginationboxtest4.paginationboxtest4h5 {
    display: block !important;
  }

  .paginationboxtest4h5.el-pagination button,
  .el-pagination span:not([class*="suffix"]) {
    // margin-top: 10px;
    text-align: center;
  }
  .total-number{
    text-align: center;
    margin-bottom: 10px;
  }
  .paginationboxtest4h5 .el-pagination {
    width: 100% !important;
    display: flex !important;
    justify-content: center;
  }
}

.loading::before {
  content: "";
  width: 20px;
  display: inline-block;
  vertical-align: middle;
  animation: rotating 2s linear infinite;
  height: 20px;
  margin-right: 6px;
  background: url("@/assets/test4-img/loading.png") center center no-repeat;
  background-size: 100%;
}

.loading {
  pointer-events: none;
}

.contact {
  position: fixed;
  bottom: 24px;
  right: 24px;
  cursor: pointer;

  z-index: 12;
  user-select: none;
  /* 标准语法 */
  -webkit-user-select: none;
  /* Safari/Chrome */
  -moz-user-select: none;
  /* Firefox */
  -ms-user-select: none;

  /* IE/Edge */
  img {
    width: 24px;
    height: 24px;
    pointer-events: none;
  }

  span {
    color: #000;
    font-weight: 500;
  }

  .contact_box {
    width: 48px;
    height: 48px;
    overflow: hidden;
    display: flex;
    align-items: center;
    column-gap: 16px;
    transition: 200ms linear;
    border-radius: 24px;
    background-color: #dbff00;
    padding: 0 12px;

    &:hover {
      width: 138px !important;
    }

    &.zhcontact {
      white-space: nowrap;

      &:hover {
        width: 100px !important;
      }
    }
  }

  
  &::-moz-selection {
    /* Firefox */
    background: transparent;
    // color: white;
  }

  &::selection {
    background: transparent;
    // color: white;
  }
}
.info {
    position: absolute;
    right: -8px;
    top: -8px;
    min-height: 25px;
    min-width: 25px;
    padding: 0 5px;
    background-color: red;
    color: white;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 15px;
  }

.zhcontact {
  white-space: nowrap;

  &:hover {
    width: 100px;
  }
}
</style>
