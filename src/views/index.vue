<template>
  <div>
    <main class="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-6 pt-6 md:pt-8 pb-12">
      <div class="animate-in fade-in duration-500">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-database w-6 h-6 text-titan-primary" aria-hidden="true">
                <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
                <path d="M3 12A9 3 0 0 0 21 12"></path>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">{{ $t("区块高度") }}</p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ getoverviewinfor.block_height || 0 }}
                </h3>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-wallet w-6 h-6 text-titan-primary" aria-hidden="true">
                <path
                  d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1">
                </path>
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"></path>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">{{ $t("钱包数量") }}</p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ getoverviewinfor.wallet_addresses || 0 }}
                </h3>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-link w-6 h-6 text-titan-primary" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">
                {{ $t("在线节点数") }}
              </p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ getoverviewinfor.online_node || 0 }}
                </h3>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-hard-drive w-6 h-6 text-titan-primary" aria-hidden="true">
                <line x1="22" x2="2" y1="12" y2="12"></line>
                <path
                  d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z">
                </path>
                <line x1="6" x2="6.01" y1="16" y2="16"></line>
                <line x1="10" x2="10.01" y1="16" y2="16"></line>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">
                {{ $t("承诺存储空间") }}
              </p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ formatGb(getoverviewinfor.storage_space || 0).split(" ")[0] }}
                </h3>
                <span class="text-titan-muted text-sm font-medium">{{ formatGb(getoverviewinfor.storage_space ||
                  0).split(" ")[1] }}</span>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-arrow-up w-6 h-6 text-titan-primary" aria-hidden="true">
                <path d="m5 12 7-7 7 7"></path>
                <path d="M12 19V5"></path>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">{{ $t("上行带宽") }}</p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ formatGb3(getoverviewinfor.up_bandwidth / 1024 || 0).split(" ")[0] }}
                </h3>
                <span class="text-titan-muted text-sm font-medium">{{ formatGb3(getoverviewinfor.up_bandwidth / 1024 ||
                  0).split(" ")[1] }}ps</span>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-arrow-down w-6 h-6 text-titan-primary" aria-hidden="true">
                <path d="M12 5v14"></path>
                <path d="m19 12-7 7-7-7"></path>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">{{ $t("下行带宽") }}</p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ formatGb3(getoverviewinfor.down_bandwidth / 1024 || 0).split(" ")[0] }}
                </h3>
                <span class="text-titan-muted text-sm font-medium">{{ formatGb3(getoverviewinfor.down_bandwidth / 1024
                  || 0).split(" ")[1] }}ps</span>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-globe w-6 h-6 text-titan-primary" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                <path d="M2 12h20"></path>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">
                {{ $t("网络资源使用率") }}
              </p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{
                    (getoverviewinfor.resource_utilization * 100 || 0).toFixed(2)
                  }}%
                </h3>
              </div>
            </div>
          </div>
          <div
            class="bg-titan-card border border-titan-border rounded-xl p-6 flex items-center space-x-5 hover:border-titan-primary/30 transition-colors duration-300">
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-titan-primary/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-cpu w-6 h-6 text-titan-primary" aria-hidden="true">
                <path d="M12 20v2"></path>
                <path d="M12 2v2"></path>
                <path d="M17 20v2"></path>
                <path d="M17 2v2"></path>
                <path d="M2 12h2"></path>
                <path d="M2 17h2"></path>
                <path d="M2 7h2"></path>
                <path d="M20 12h2"></path>
                <path d="M20 17h2"></path>
                <path d="M20 7h2"></path>
                <path d="M7 20v2"></path>
                <path d="M7 2v2"></path>
                <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                <rect x="8" y="8" width="8" height="8" rx="1"></rect>
              </svg>
            </div>
            <div>
              <p class="text-titan-muted text-sm font-medium mb-1">{{ $t("计算资源") }}</p>
              <div class="flex items-baseline space-x-2">
                <h3 class="text-2xl font-bold text-white tracking-tight">
                  {{ getoverviewinfor.computing_resources || 0 }}
                </h3>
                <span class="text-titan-muted text-sm font-medium">{{ $t("核心数") }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="w-full bg-titan-card border border-titan-border rounded-xl p-4 md:p-6 mt-6 md:mt-8">
          <div class="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <h2 class="text-xl font-bold text-white mb-4 md:mb-0 flex items-center justify-between md:w-auto"> {{ $t("网络统计") }}
               <mySelect class="h5" :options="options" v-model="value" />
            </h2>
            <div class="flex items-center space-x-4">
              <div class="flex bg-[#0B0C10] p-1 rounded-lg border border-titan-border w-full md:w-auto">
                <button @click="nodeidtab(1)" :class="nodeidtabColor == 1 ? 'bg-titan-border text-white shadow-sm' : ''"
                  class="flex-1 md:flex-none px-2 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all duration-200 flex items-center justify-center
                    text-titan-muted hover:text-white">
                  {{ $t("节点") }}</button><button @click="nodeidtab(2)"
                  :class="nodeidtabColor == 2 ? 'bg-titan-border text-white shadow-sm' : ''"
                  class="flex-1 md:flex-none px-2 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all duration-200 flex items-center justify-center
                    text-titan-muted hover:text-white">
                  {{ $t("带宽") }}</button><button @click="nodeidtab(3)"
                  :class="nodeidtabColor == 3 ? 'bg-titan-border text-white shadow-sm' : ''"
                  class="flex-1 md:flex-none px-2 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all duration-200 flex items-center justify-center
                    text-titan-muted hover:text-white">
                  {{ $t("计算") }}</button><button @click="nodeidtab(4)"
                  :class="nodeidtabColor == 4 ? 'bg-titan-border text-white shadow-sm' : ''"
                  class="flex-1 md:flex-none px-2 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all duration-200 flex items-center justify-center
                    text-titan-muted hover:text-whitee">
                  {{ $t("存储") }}
                </button>
              </div>
              <mySelect class="pc" :options="options" v-model="value" />
            </div>
          </div>
          <div class="w-full h-[400px]">
            <div class="recharts-responsive-container" style="width: 100%; height: 100%; min-width: 0px">
              <div style="width: 100%; height: 400px">
                <div v-if="nodeidtabColor == 1" style="width: 100%; height: 100%" id="nodechart"></div>
                <div v-if="nodeidtabColor == 2" style="width: 100%; height: 100%" id="bandwidthchart"></div>
                <div v-if="nodeidtabColor == 3" style="width: 100%; height: 100%" id="calculatechart"></div>
                <div v-if="nodeidtabColor == 4" style="width: 100%; height: 100%" id="storechart"></div>
                <div v-if="nodeidtabColor == 5" style="width: 100%; height: 100%" id="netchart"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import myheader from "@/components/header";
import myModal from "@/components/myModal.vue";
import { mapMutations, mapState } from "vuex";
import {
  formatGb,
  formatGb2,
  formatGb3,
  convertByteSize,
  initTime,
  isMobileBrowser,
} from "@/utils/config";
const echarts = require("echarts");
import mySelect from "@/components/mySelect.vue";
export default {
  data() {
    return {
      kplLoading: false,
      coinShow: false,
      nodeidtabColor: 1,
      formatGb: formatGb,
      formatGb2: formatGb2,
      formatGb3: formatGb3,
      initTime: initTime,
      convertByteSize,
      dataList: [],
      getoverviewinfor: {},
      nodeShow: false,
      options: [
        {
          value: "7",
          label: this.$t("近7天"),
        },
        {
          value: "15",
          label: this.$t("近15天"),
        },
        {
          value: "30",
          label: this.$t("近30天"),
        },
      ],
      value: "7",
    };
  },
  components: {
    myheader,
    myModal,
    mySelect
  },
  computed: {
    ...mapState(["token"]),
  },
  watch: {
    value() {
      this.getchartes();
    },
    token(n) {
      if (!n) {
        this.userInfo = {};
        this.loginForm = {
          email: "",
          password: "",
          emailCode: "",
        };
        this.count = 60;
      }
    },
  },
  methods: {
    ...mapMutations(["setAddress", "setToken", "loginOut"]),
    getchartes() {
      this.$http
        .get("/api/network/statistics_info?day=" + this.value, {})
        .then((res) => {
          this.dataList = res.list || [];
          this.nodeidtab(this.nodeidtabColor);
        });
    },
    getoverview() {
      this.$http.get("/api/network/overview").then((res) => {
        this.getoverviewinfor = res || {};
      });
    },
    initNodechart() {
      const list = this.dataList;
      const option = {
        tooltip: {
          axisPointer: {
            lineStyle: {
              type: 'solid',
              color: '#e2e8f0'
            }
          },
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          textStyle: {
            color: '#fff',
            fontSize: 12
          },
          borderWidth: 0,
          trigger: "axis",
          formatter: (params) => {
            const title = params[0].axisValue;
            const lines = params.map(item => {
              const color = item.seriesIndex === 0 ? 'rgb(0, 122, 255)' : 'rgb(6, 182, 212)';
              return `
                ${item.marker}
                ${item.seriesName}
                <span class="mar8" style="color:${color}">${item.value}</span>
              `;
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          data: [
            {
              name: this.$t("实时在线"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
            {
              name: this.$t("累计在线"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
          ],
        },
        grid: {
          left: "2%",
          right: "4%",
          bottom: "10%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: list.map((item) =>
            initTime(item.created_at * 1000, "YYYY-MM-DD")
          ),
          axisLine: {
            show: false,
            lineStyle: {
              color: "#EEEEEE",
            },
          },
          axisTick: {
            show: false,
            axisLine: {
              show: false,
            },
          },
          axisLabel: {
            color: "#e2e8f0",
            fontSize: 12,
          },
          splitLine: {
            show: false,
            lineStyle: {
              type: "dashed",
              color: "#424141",
            },
          },
        },
        yAxis: [
          {
            type: "value",
            axisLine: {
              show: false,
            },
            splitLine: {
              show: true,
              lineStyle: {
                type: "dashed",
                color: "rgba(66, 65, 65, 0.3)",
              },
            },

            axisLabel: {
              fontSize: 12,
              color: "#e2e8f0",
              formatter: function (value, index) {
                return value + " nodes";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("实时在线"),
            smooth: true,
            type: "line",
            symbol: "none",
            data: list.map((item) => item.current_node),
            itemStyle: {
              color: "rgb(0, 122, 255)",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(0, 122, 255, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
          {
            name: this.$t("累计在线"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.total_node),
            itemStyle: {
              color: "rgb(6, 182, 212)",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(6, 182, 212, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("nodechart"));
      echarts.init(document.getElementById("nodechart")).setOption(option);
    },
    initStorechart() {
      const list = this.dataList;
      const option = {
        tooltip: {
          axisPointer: {
            lineStyle: {
              type: 'solid',
              color: '#e2e8f0'
            }
          },
          trigger: "axis",
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          textStyle: {
            color: '#fff',
            fontSize: 12
          },
          borderWidth: 0,
          formatter: (params) => {
            const title = params[0].axisValue;
            const lines = params.map(item => {
              const color = item.seriesIndex === 0 ? '#00F46A' : '#00B2FF';
              return `
                ${item.marker}
                ${item.seriesName}：
                <span class="mar8" style="color:${color}">${formatGb(item.value)}</span>
              `;
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          data: [
            {
              name: this.$t("承诺存储空间"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
            {
              name: this.$t("已用存储空间"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
          ],
        },
        grid: {
          left: "0%",
          right: "4%",
          bottom: "10%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: list.map((item) =>
            initTime(item.created_at * 1000, "YYYY-MM-DD")
          ),
          axisLine: {
            show: false,
            lineStyle: {
              color: "#EEEEEE",
            },
          },
          axisTick: {
            show: false,
            axisLine: {
              show: false,
            },
          },
          axisLabel: {
            color: "#e2e8f0",
            fontSize: 14,
          },
          splitLine: {
            show: false,
            lineStyle: {
              type: "dashed",
              color: "#424141",
            },
          },
        },
        yAxis: [
          {
            type: "value",
            axisLine: {
              show: false,
            },
            splitLine: {
              show: true,
              lineStyle: {
                type: "dashed",
                color: "rgba(66, 65, 65, 0.3)",
              },
            },
            axisLabel: {
              fontSize: 12,
              color: "#e2e8f0",
              formatter: function (value, index) {
                return formatGb(Math.round(value));
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("承诺存储空间"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.storage_space),
            itemStyle: {
              color: "#00F46A",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(255,255,255,0.1)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
          {
            name: this.$t("已用存储空间"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.storage_space_usage),
            itemStyle: {
              color: "#00B2FF",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(255,255,255,0.1)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("storechart"));
      echarts.init(document.getElementById("storechart")).setOption(option);
    },
    initBandwidthchart() {
      const list = this.dataList;
      const option = {
        tooltip: {
          trigger: "axis",
          axisPointer: {
            lineStyle: {
              type: 'solid',
              color: '#e2e8f0'
            }
          },
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          textStyle: {
            color: '#fff',
            fontSize: 12
          },
          borderWidth: 0,
          formatter: (params) => {
            const title = params[0].axisValue;
            const lines = params.map(item => {
              const color = item.seriesIndex === 0 ? '#00FFFF' : '#FF9D00';
              return `
                ${item.marker}
                ${item.seriesName}：
                <span class="mar8" style="color:${color}">${formatGb3(item.value / 1024)}</span>
              `;
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          data: [
            {
              name: this.$t("已验证上行带宽"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
            {
              name: this.$t("已验证下行带宽"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
          ],
        },
        grid: {
          left: "0%",
          right: "4%",
          bottom: isMobileBrowser() ? "26%" : "10%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: list.map((item) =>
            initTime(item.created_at * 1000, "YYYY-MM-DD")
          ),
          axisLine: {
            show: false,
            lineStyle: {
              color: "#EEEEEE",
            },
          },
          axisTick: {
            show: false,
            axisLine: {
              show: false,
            },
          },
          axisLabel: {
            color: "#e2e8f0",
            fontSize: 12,
          },
          splitLine: {
            show: false,
            lineStyle: {
              type: "dashed",
              color: "#424141",
            },
          },
        },
        yAxis: [
          {
            type: "value",
            axisLine: {
              show: false,
            },
            splitLine: {
              show: true,
              lineStyle: {
                type: "dashed",
                color: "rgba(66, 65, 65, 0.3)",
              },
            },
            axisLabel: {
              fontSize: 14,
              color: "#999999",
              formatter: function (value, index) {
                return Math.round(value / 1024) + " Gbps";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("已验证上行带宽"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.bandwidth_up_load),
            itemStyle: {
              color: "#00FFFF",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(255,255,255,0.1)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
          {
            name: this.$t("已验证下行带宽"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.bandwidth_down_load),
            itemStyle: {
              color: "#FF9D00",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(255,255,255,0.1)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("bandwidthchart"));
      echarts.init(document.getElementById("bandwidthchart")).setOption(option);
    },
    initCalculatechart() {
      const list = this.dataList;
      const option = {
        tooltip: {
          trigger: "axis",
          axisPointer: {
            lineStyle: {
              type: 'solid',
              color: '#e2e8f0'
            }
          },
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          textStyle: {
            color: '#fff',
            fontSize: 12
          },
          borderWidth: 0,
          formatter: (params) => {
            const title = params[0].axisValue;
            const lines = params.map(item => {
              const color = item.seriesIndex === 0 ? '#00F46A' : '#00B2FF';
              const unit = item.seriesIndex == 1 ? 'GB' : 'Cores';
              return `
                ${item.marker}
                ${item.seriesName}：
                <span class="mar8" style="color:${color}">${item.value}${unit}</span>
              `;
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          data: [
            {
              name: this.$t("CPU 核心数"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
            {
              name: this.$t("内存 (GB)"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
          ],
        },
        grid: {
          left: "0%",
          right: "4%",
          bottom: "10%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: list.map((item) =>
            initTime(item.created_at * 1000, "YYYY-MM-DD")
          ),
          axisLine: {
            show: false,
            lineStyle: {
              color: "#EEEEEE",
            },
          },
          axisTick: {
            show: false,
            axisLine: {
              show: false,
            },
          },
          axisLabel: {
            color: "#e2e8f0",
            fontSize: 12,
          },
          splitLine: {
            show: false,
            lineStyle: {
              type: "dashed",
              color: "#424141",
            },
          },
        },
        yAxis: [
          {
            type: "value",
            axisLine: {
              show: false,
              lineStyle: {
                color: "#888ad8",
              },
            },
            splitLine: {
              show: true,
              lineStyle: {
                type: "dashed",
                color: "rgba(66, 65, 65, 0.3)",
              },
            },
            axisLabel: {
              fontSize: 12,
              color: "#e2e8f0",
              formatter: function (value, index) {
                return value + " Cores";
              },
            },
          },
          {
            type: "value",
            axisLine: {
              show: true,
              lineStyle: {
                color: "#82ca9d",
              },
            },
            splitLine: {
              show: false,
              lineStyle: {
                type: "dashed",
              },
            },
            axisLabel: {
              fontSize: 12,
              color: "#e2e8f0",
              formatter: function (value, index) {
                return value + " GB";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("CPU 核心数"),
            type: "bar",
            data: list.map((item) => item.cpu_core),
            itemStyle: {
              color: "#00F46A",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(255,255,255,0.1)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
          {
            name: this.$t("内存 (GB)"),
            type: "bar",
            yAxisIndex: 1,
            data: list.map((item) => item.memory),
            itemStyle: {
              color: "#00B2FF",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(255,255,255,0.1)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("calculatechart"));
      echarts.init(document.getElementById("calculatechart")).setOption(option);
    },
    initNetchart() {
      const list = this.dataList;
      const option = {
        tooltip: {
          trigger: "axis",
          formatter: (params) => {
            var relVal = `<div class='chart-tooltip'><span class='tooltip-title'>${params[0].name}</span>`;
            for (var i = 0, l = params.length; i < l; i++) {
              const color = params[i].seriesIndex === 0 ? '#888ad8' : '#00F46A';
              relVal +=
                "<div class='formatter-title'>" +
                `<span>${params[i].seriesName}：</span>` +
                `<span class="mar8" style="color:${color}">${params[i].value}</span>` +
                "&nbsp" +
                "TNT4";
              ("</div>");
            }
            relVal += "</div>";
            return relVal;
          },
        },
        legend: {
          data: [
            {
              name: this.$t("收益"),
              textStyle: {
                color: "#888ad8",
                fontSize: "14",
              },
            },
          ],
        },
        grid: {
          left: "0%",
          right: "4%",
          bottom: "10%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: list.map((item) =>
            initTime(item.created_at * 1000, "YYYY-MM-DD")
          ),
          axisLabel: {
            color: "#09090b",
            fontSize: 14,
          },
        },
        yAxis: [
          {
            type: "value",
            axisLine: {
              show: true,
            },
            axisLabel: {
              fontSize: 14,
              color: "#09090b",
              formatter: function (value, index) {
                return value + " TNT4";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("收益"),
            type: "line",
            smooth: false,
            data: list.map((item) => item.income),
            itemStyle: {
              color: "#888ad8",
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("netchart"));
      echarts.init(document.getElementById("netchart")).setOption(option);
    },
    changeLang(lang) {
      this.$i18n.locale = this.$i18n.locale == "zh" ? "en" : "zh";
      localStorage.webLang = this.$i18n.locale;
    },
    Learnmore() {
      window.open("https://titannet.io/");
    },
    nodeidtab(n) {
      this.nodeidtabColor = n;
      this.$nextTick(() => {
        if (n == 1) {
          this.initNodechart();
        }
        if (n == 2) {
          this.initBandwidthchart();
        }
        if (n == 3) {
          this.initCalculatechart();
        }
        if (n == 4) {
          this.initStorechart();
        }
        if (n == 5) {
          this.initNetchart();
        }
      });
    },
  },
  mounted() {
    this.$nextTick(() => { });
    // this.initNodechart();
    this.getchartes();
    // this.initBandwidthchart()
    this.getoverview();
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="less">
::-webkit-scrollbar {
  width: 8px;
}
.h5{
  display: none;
}

::-webkit-scrollbar-thumb {
  border-radius: 26px;
  /* box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2); */
  background: #232525;
}

::-webkit-scrollbar-track {
  width: 8px;
}
.mar8{
  margin-left:8px;
}
</style>
<style scoped lang="less">
@media (max-width: 768px) {
  .h5{
    display: block;
  }
  .pc{
    display: none;
  }
}
</style>