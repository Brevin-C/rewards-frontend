<template>
  <div>
    <main class="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-6 pt-6 md:pt-8 pb-12">
      <div class="w-full space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 class="text-2xl font-bold text-white mb-6">
            {{ $t("时间加权平均价格(TWAP)计算模型") }}
          </h1>
          <p class="text-titan-muted text-sm leading-relaxed max-w-5xl">
            {{
              $t(
                "我们引入基于48小时平均价格(TWAP)的动态奖励计算机制，确保回报更加稳定，不受短期市场波动影响。此机制通过双倍资源贡献奖励(2x)，让每位贡献者获得更合理的收益回报。"
              )
            }}
          </p>
        </div>
        <div class="bg-titan-card border border-titan-border rounded-xl p-8">
          <div class="mb-6">
            <p class="text-titan-muted text-xs mb-1">
              {{ $t("48小时TWAP平均价格") }}
            </p>
            <h2 class="text-xl font-bold text-white">
              {{ $t("48小时价格走势") }}
            </h2>
          </div>
          <div class="h-[300px] w-full">
            <div style="width: 100%; height: 100%" id="pricechart"></div>
          </div>
        </div>
        <div
          class="bg-titan-card border border-titan-border rounded-xl p-12 flex flex-col items-center justify-center text-center">
          <p class="text-titan-muted text-sm mb-4">{{ $t("48小时TWAP值") }}</p>
          <h2 class="text-4xl md:text-5xl font-mono font-bold text-[#22C55E] mb-4 tracking-wider"
            style="text-shadow: rgba(34, 197, 94, 0.2) 0px 0px 20px">
            {{ s48 }} FIL
          </h2>
          <p class="text-titan-muted text-xs">
            {{ $t("基于48小时平均价格计算") }}
          </p>
        </div>
        <div class="bg-titan-card border border-titan-border rounded-xl overflow-hidden">
          <div class="p-6 border-b border-titan-border flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="lucide lucide-file-text w-5 h-5 text-titan-primary" aria-hidden="true">
              <path
                d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z">
              </path>
              <path d="M14 2v5a1 1 0 0 0 1 1h5"></path>
              <path d="M10 9H8"></path>
              <path d="M16 13H8"></path>
              <path d="M16 17H8"></path>
            </svg>
            <h3 class="text-base font-bold text-titan-primary">
              {{ $t("TWAP详情列表") }}
            </h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left" v-loading="networkLoading">
              <thead class="bg-[#0D0E12] text-titan-muted text-xs font-medium">
                <tr>
                  <th class="px-4 py-4 font-normal">
                    {{ $t("日期") }}(UTC+08:00)
                  </th>
                  <th class="px-4 py-4 font-normal">
                    {{ $t("TWAP平均价格 (USDT)") }}
                  </th>
                  <th class="px-4 py-4 font-normal text-right">
                    {{ $t("变化率") }}
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-titan-border">
                <tr class="hover:bg-[#1F2229]/30 transition-colors text-white" v-for="(item, index) in networkrcvList"
                  :key="index">
                  <td class="px-4 py-4 font-mono text-titan-muted">
                    {{ initTime(item.created_at * 1000, "YYYY-MM-DD") }}
                  </td>
                  <td class="px-4 py-4 font-mono font-bold">
                    {{ item.average_price_f }} FIL
                  </td>
                  <td class="px-4 py-4 text-right font-mono font-bold text-titan-muted">
                    <span v-if="item.rate - 0 < 0" class="text-red-400">{{ item.rate_f * 100 }}%</span>
                    <span class="text-[#00F46A]" v-if="item.rate - 0 > 0">+{{ item.rate_f * 100 }}%</span>
                    <span style="color: #d1d5db" v-if="item.rate - 0 == 0">{{ item.rate_f }}%</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div v-if="networkrcvList.length == 0 && !networkLoading" style="width: 100%">
              <NoData></NoData>
            </div>
          </div>
          <div class="paginationboxtest4 paginationboxtest4pc" v-if="networkrcvList.length > 0">
            <div class="total-number">
              <span>{{ $t("共") }}</span>
              <span> {{ page.total }} </span>
              <span>{{ $t("条数据") }}</span>
            </div>
            <div class="content">
              <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                :page-sizes="[10, 20, 25, 50, 100]" :current-page="page.current" :page-size="page.pageSize"
                layout="sizes, prev, pager, next, jumper" :total="page.total">
              </el-pagination>
            </div>
          </div>
          <div class="paginationboxtest4 paginationboxtest4h5" v-if="networkrcvList.length > 0">
            <div class="content">
              <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                :page-sizes="[10, 20, 25, 50, 100]" :current-page="page.current" :page-size="page.pageSize"
                layout="prev, pager, next, jumper" :total="page.total" :pager-count="5">
              </el-pagination>
            </div>
          </div>
        </div>
        <div class="text-titan-muted text-xs leading-relaxed opacity-60">
          *
          {{
            $t(
              "TWAP值通过计算48小时内的平均价格，有效减少短期市场波动影响，为资源贡献奖励提供更稳定的价格基准"
            )
          }}
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import NoData from "@/components/noData.vue";
import dayjs from "dayjs";
var utc = require("dayjs/plugin/utc");
dayjs.extend(utc);
import {
  formatGb,
  convertByteSize,
  initTime,
  isMobileBrowser,
} from "@/utils/config";
const echarts = require("echarts");
let myChart = null;

export default {
  data() {
    return {
      day: 0,
      s48: 0,
      networkrcvList: [],
      networkLoading: false,
      initTime: initTime,
      dayjs,
      page: {
        current: 1,
        pageSize: 10,
        totalPage: 0,
        total: 0,
      },
    };
  },
  components: {
    NoData,
  },
  methods: {
    handleCurrentChange(val) {
      this.page.current = val;
      this.networkrcv();
    },
    handleSizeChange(val) {
      this.page.pageSize = val;
      this.networkrcv();
    },
    getchartes() {
      this.$http
        .get(
          "/api/network/tnt_price_history?start=" +
          this.$dayjs().subtract(2, "day").format("YYYY-MM-DD HH:mm:ss") +
          "&end=" +
          this.$dayjs().format("YYYY-MM-DD HH:mm:ss")
        )
        .then((res) => {
          this.s48 = (res.list_fil || [])[res.list_fil.length - 1].average_price || 0;
          this.initPricechart(res.list_fil || []);
        });
    },
    networkrcv() {
      this.networkLoading = true;
      this.$http
        .get(
          "/api/network/twap_record_history?page=" +
          this.page.current +
          "&size=" +
          this.page.pageSize
        )
        .then((res) => {
          this.networkLoading = false;
          this.networkrcvList = res.list || [];
          this.page.total = res.total;
        })
        .catch((err) => {
          this.networkLoading = false;
        });
    },
    initPricechart(list) {
      const that = this;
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
            const title = that.dayjs(+params[0].axisValue).format('HH:mm');
            const lines = params.map(item => {
              const color = item.seriesIndex === 0 ? '#10B981' : '#007aff';
              return `
                ${item.marker}
                ${item.seriesName}：
                <span style="color:${color}">${item.value}</span>
              `;
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          bottom: "10",
          show: false,
          data: [
            {
              name: that.$t("市场价格"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "12",
              },
            },
            {
              name: that.$t("TWAP平均价格"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "12",
              },
            },
          ],
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "10%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: list.map(
            (item) => item.created_at * 1000
          ),
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            color: "#e2e8f0",
            fontSize: 14,
            formatter: function (value) {
              return that.$dayjs(+value).format("HH:mm");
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
            axisTick: {
              show: false,
            },

            axisLabel: {
              fontSize: 14,
              color: "#e2e8f0",
              formatter: function (value, index) {
                return value + " FIL";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("市场价格"),
            type: "line",
            smooth: true,
            data: list.map((item) => item.price),
            showSymbol: false,
            symbol: "circle",
            symbolSize: 10,
            itemStyle: {
              color: "#10B981",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(16, 185, 129, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(255,255,255,0)",
                },
              ]),
            },
          },
          {
            name: this.$t("TWAP平均价格"),
            type: "line",
            smooth: true,
            showSymbol: false,
            symbol: "circle",
            symbolSize: 10,
            data: list.map((item) => item.average_price),
            itemStyle: {
              color: "#007aff",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: 'rgba(47, 128, 237, 0.5)'
                },
                {
                  offset: 1,
                  color: 'rgba(23, 67, 136, 0)'
                },
              ]),
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("pricechart"));
      echarts.init(document.getElementById("pricechart")).setOption(option);
    },
  },
  mounted() {
    this.getchartes();
    this.networkrcv();
  },
};
</script>
<style>
[data-chart="chart-r0"] {
  --color-baseMultiplier: hsl(var(--primary));
  --color-finalMultiplier: hsl(var(--secondary));
}

.dark [data-chart="chart-r0"] {
  --color-baseMultiplier: hsl(var(--primary));
  --color-finalMultiplier: hsl(var(--secondary));
}
</style>
<style>
.paginationboxtest4h5 {
  display: none;
}

::-webkit-scrollbar {
  width: 8px;
}

.discolor {
  opacity: 0.5;
  pointer-events: none;
}

::-webkit-scrollbar-thumb {
  border-radius: 26px;
  background: #232525;
}

::-webkit-scrollbar-track {
  width: 4px;
}

.el-slider__button {
  background-color: #fff !important;
  border: 2px solid #181818 !important;
}
</style>
<style scoped lang="less">
@media (max-width: 768px) {
  .paginationboxtest4h5 {
    display: block !important;
  }

  .paginationboxtest4pc {
    display: none;
  }

  .vis-cont-paginationbox {
    display: none;
  }

  .h5-vis-cont-paginationbox {
    display: block !important;
  }
}
</style>
