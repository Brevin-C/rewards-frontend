<template>
  <div>
    <main class="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-6 pt-6 md:pt-8 pb-12">
      <div class="w-full flex flex-col items-center gap-6 pb-20">
        <div :class="!nodeinfo.node_id ? 'min-height-serach' : ''"
          class="relative w-full rounded-3xl bg-[#0B0C10] overflow-hidden transition-all duration-700 ease-in-out flex flex-col items-center justify-center py-12">
          <div class="absolute inset-0 opacity-[0.03] hg" style="
              background-image: linear-gradient(
                  rgb(255, 255, 255) 1px,
                  transparent 1px
                ),
                linear-gradient(90deg, rgb(255, 255, 255) 1px, transparent 1px);
              background-size: 40px 40px;
            "></div>
          <div
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none">
          </div>
          <div class="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center text-center">
            <div class="text-slate-500 text-sm md:text-base tracking-widest mb-4 font-light opacity-80">
              {{ $t("节点详情页") }}
            </div>
            <h1 class="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-8 md:mb-10 tracking-wide">
              {{ $t("Titan FIL 数据分析平台") }}
            </h1>
            <div class="w-full max-w-2xl relative">
              <div
                class="relative flex items-center bg-white rounded-full p-1 md:p-1.5 shadow-2xl transition-transform transform hover:scale-[1.01]">
                <input :placeholder="$t('请输入节点ID')"
                  class="flex-grow bg-transparent text-slate-800 placeholder:text-slate-400 text-lg px-6 py-3 outline-none rounded-l-full font-normal"
                  type="text" v-model="text" data-listener-added_7d98cb2d="true" @keyup.enter="searchClick" /><button
                  @click="searchClick"
                  class="w-12 h-12 bg-[#007AFF] rounded-full flex items-center justify-center hover:bg-[#0062cc] transition-colors text-white shadow-lg shadow-blue-500/20 active:scale-95">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-search w-5 h-5" aria-hidden="true">
                    <path d="m21 21-4.34-4.34"></path>
                    <circle cx="11" cy="11" r="8"></circle>
                  </svg>
                </button>
              </div>
              <p class="mt-5 text-slate-500 text-sm font-light">
                {{ $t("请输入您的节点ID以查看详细信息。") }}
              </p>
            </div>
          </div>
        </div>
        <div v-show="nodeinfo.node_id" class="w-full space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div
            class="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
            <div class="flex items-start space-x-3">
              <div class="mt-1 bg-[#007AFF] p-1 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                  class="lucide lucide-circle-check w-4 h-4 text-white" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-slate-900 font-bold text-sm mb-1">
                  {{ $t("新节点上线攻略：从成功运行到收益提升") }}
                </h3>
                <ol class="text-xs text-slate-500 list-decimal pl-4 space-y-1 marker:text-slate-400">
                  <li>{{ $t("请确保节点保持高在线率与高带宽，提升服务质量可显著提高收益。") }}</li>
                  <li>{{ $t("建议在初始阶段保持节点稳定运行，避免频繁重启或网络波动。") }}</li>
                  <li>{{ $t("如遇到任何问题，可在 Titan 社区或官方渠道获取运维支持。") }}</li>
                </ol>
              </div>
            </div>
            <button @click="nodeviewmoreClick"
              class="whitespace-nowrap px-4 py-1.5 border border-[#007AFF] text-[#007AFF] text-xs font-medium rounded hover:bg-[#007AFF]/5 transition-colors">
              {{ $t("查看攻略") }}
            </button>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm h-full">
              <h3 class="text-slate-900 font-bold text-base mb-4 md:mb-6 border-b border-slate-100 pb-4">{{ $t("节点基础信息")
                }}</h3>
              <div class="grid grid-cols-2 gap-y-4 md:gap-y-6 text-sm">
                <div class="space-y-1"><span class="text-slate-500 text-xs">{{ $t("节点ID") }}</span>
                  <div class="text-slate-900 font-medium font-mono text-xs md:text-sm">{{ nodeinfo.node_id }}</div>
                </div>
                <div class="space-y-1"><span class="text-slate-500 text-xs">{{ $t('节点地区') }}</span>
                  <div class="text-slate-900 font-medium text-xs md:text-sm truncate">{{ nodeinfo.location || "-" }}
                  </div>
                </div>
                <div class="space-y-1"><span class="text-slate-500 text-xs">{{ $t('当前状态') }}</span>
                  <div> <span v-if="nodeinfo.status == 1"
                      class="inline-block bg-[#22C55E]/10 text-[#22C55E] px-2 py-0.5 rounded text-xs font-bold border border-[#22C55E]/20">{{
                        $t("在线") }}</span>
                    <span
                      class="px-2 py-1 rounded text-xs font-medium border w-fit bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                      v-if="nodeinfo.status == 0">{{ $t("故障") }}</span>
                    <span
                      class="px-2 py-1 rounded text-xs font-medium border bg-red-500/10 text-red-500 border-red-500/20"
                      v-if="nodeinfo.status == 2">{{ $t("离线") }}</span>
                  </div>
                </div>
                <div class="space-y-1"><span class="text-slate-500 text-xs">{{ $t('运行版本') }}</span>
                  <div class="text-slate-900 font-medium text-xs md:text-sm Agent v0.1.3">{{ nodeinfo.app_ver || "-" }}
                  </div>
                </div>
                <div class="space-y-1"><span class="text-slate-500 text-xs">{{ $t('运行时长') }}</span>
                  <div class="text-slate-900 font-medium text-xs md:text-sm" v-html="wrapNumbersInString1(formatMinute(nodeinfo.online || 0))
                    "></div>
                </div>
                <div class="space-y-1"><span class="text-slate-500 text-xs">{{ $t('最近上报时间') }}</span>
                  <div class="text-slate-900 font-medium text-xs md:text-sm">{{ initTime(nodeinfo.update_at * 1000,
                    "YYYY-MM-DD") }}</div>
                </div>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm flex flex-col h-full">
              <div class="flex justify-between items-center mb-4 md:mb-6 border-b border-slate-100 pb-4">
                <h3 class="text-slate-900 font-bold text-base">{{ $t('收益信息') }}</h3><span
                  class="text-slate-400 text-[10px] md:text-xs">{{ $t('以 FIL 结算，TNT4 作为激励') }}</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 flex-grow content-center">
                <div
                  class="bg-slate-50 border border-slate-100 rounded-lg p-3 md:p-4 flex flex-row md:flex-col items-center justify-between md:justify-center text-center hover:border-blue-100 transition-colors">
                  <span class="text-slate-500 text-xs md:mb-2">{{ $t('今日收益') }}</span>
                  <div class="text-right md:text-center">
                    <div class="text-[#007AFF] font-bold text-base md:text-lg lg:text-xl font-mono break-all">{{
                      nodeinfo.today_income || 0 }}
                    </div><span class="text-[#007AFF]/60 text-xs mt-1 block">FIL</span>
                  </div>
                </div>
                <div
                  class="bg-slate-50 border border-slate-100 rounded-lg p-3 md:p-4 flex flex-row md:flex-col items-center justify-between md:justify-center text-center hover:border-blue-100 transition-colors">
                  <span class="text-slate-500 text-xs md:mb-2">{{ $t('累计收益') }}</span>
                  <div class="text-right md:text-center">
                    <div class="text-[#007AFF] font-bold text-base md:text-lg lg:text-xl font-mono break-all"> {{
                      nodeinfo.received_income || 0
                    }}
                    </div><span class="text-[#007AFF]/60 text-xs mt-1 block">FIL</span>
                  </div>
                </div>
                <div
                  class="bg-slate-50 border border-slate-100 rounded-lg p-3 md:p-4 flex flex-row md:flex-col items-center justify-between md:justify-center text-center hover:border-blue-100 transition-colors">
                  <span class="text-slate-500 text-xs md:mb-2">{{ $t('TNT4 奖励') }}</span>
                  <div class="text-right md:text-center">
                    <div class="text-[#007AFF] font-bold text-base md:text-lg lg:text-xl font-mono break-all">{{
                      nodeinfo.today_income_lock || 0 }}
                    </div><span class="text-[#007AFF]/60 text-xs mt-1 block">TNT4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm">
              <h3 class="text-slate-900 font-bold text-base mb-4 md:mb-6 border-b border-slate-100 pb-4">
                {{ $t('节点服务状态') }}
              </h3>
              <div class="grid grid-cols-3 gap-2 md:gap-4">
                <div class="bg-slate-50 rounded-lg p-3 md:p-4 text-center">
                  <div class="text-slate-500 text-[10px] md:text-xs mb-1 md:mb-2">
                    {{ $t("AGENT状态") }}
                  </div>
                  <div class="text-[#22C55E] font-bold text-sm md:text-base">
                    <span v-if="nodeinfo.status == 1">{{ $t("在线") }}</span>
                    <span v-if="nodeinfo.status == 2" class="text-red-500">{{ $t("离线") }}</span>
                    <span v-if="nodeinfo.status == 0" class="text-yellow-500">{{ $t("故障") }}</span>
                  </div>
                </div>
                <div class="bg-slate-50 rounded-lg p-3 md:p-4 text-center">
                  <div class="text-slate-500 text-[10px] md:text-xs mb-1 md:mb-2">
                    {{ $t("服务任务") }}
                  </div>
                  <div class="text-slate-700 font-bold text-sm md:text-base">
                    <span v-if="nodeinfo.business_id == 0">{{ $t("任务") }} P
                    </span>
                    <span v-if="nodeinfo.business_id == 1">
                      {{ $t("任务") }} QB</span>
                    <span v-if="nodeinfo.business_id == 2">
                      {{ $t("任务") }} Q</span>
                    <span v-if="nodeinfo.business_id == 3">
                      {{ $t("任务") }} X</span>
                    <span v-if="nodeinfo.business_id == 4">{{ $t("任务") }} B
                    </span>
                    <span v-if="nodeinfo.business_id == 6">{{ $t("任务") }} P2</span>
                    <span v-if="nodeinfo.business_id == 7">{{ $t("任务") }} T</span>
                    <span v-if="nodeinfo.business_id == 8">{{ $t("任务") }} F</span>
                    <span v-if="nodeinfo.business_id == 9">{{ $t("任务") }} I</span>
                    <span v-if="nodeinfo.business_id == -1">{{ $t("无任务") }}
                    </span>
                  </div>
                </div>
                <div class="bg-slate-50 rounded-lg p-3 md:p-4 text-center">
                  <div class="text-slate-500 text-[10px] md:text-xs mb-1 md:mb-2">
                    {{ $t("服务状态") }}
                  </div>
                  <span class="font-bold text-sm md:text-base" :style="{
                    color: servicestatusobj[nodeinfo.service_status]?.color,
                  }">{{
                    $i18n.locale == "zh"
                      ? servicestatusobj[nodeinfo.service_status]?.text
                      : servicestatusobj[nodeinfo.service_status]?.entext
                  }}</span>
                </div>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div class="flex flex-wrap justify-between items-center mb-6 border-b border-slate-100 pb-4">
                <h3 class="text-slate-900 font-bold text-base">
                  <div class="flex items-center space-x-8 overflow-x-auto scrollbar-hide">
                    <button
                      @click="timeIdClick(1)" :class="timeId == 1 ? 'text-titan-primary border-titan-primary' : 'hover:text-titan-primary border-transparent'"
                      class="text-titan-muted border-b-2  font-medium text-sm  transition-colors whitespace-nowrap">{{ $t("最近24小时") }}</button>
                    <button
                      @click="timeIdClick(2)" :class="timeId == 2 ? 'text-titan-primary border-titan-primary' : 'hover:text-titan-primary border-transparent'"
                      class="text-titan-muted border-b-2  font-medium text-sm  transition-colors whitespace-nowrap">{{ $t("昨天") }}</button>
                    <button
                      @click="timeIdClick(3)" :class="timeId == 3 ? 'text-titan-primary border-titan-primary' : 'hover:text-titan-primary border-transparent'"
                      class="text-titan-muted border-b-2  font-medium text-sm  transition-colors whitespace-nowrap">{{ $t("前天") }}</button>
                  </div>
                  <!-- <span v-if="timeId == 1">{{ $t("最近24小时") }}</span>
                  <span v-if="timeId == 2">{{ $t("昨天") }}</span>
                  <span v-if="timeId == 3">{{ $t("前天") }}</span> -->
                </h3>
                <div class="flex bg-slate-100 p-0.5 rounded-lg md:mt-0 mt-4">
                  <button @click="chartIdClick(1)" :class="chartId == 1
                    ? 'bg-white text-slate-800 shadow-sm rounded'
                    : ''
                    " class="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-800">
                    {{ $t('节点状态历史') }}</button><button @click="chartIdClick(2)" :class="chartId == 2
                      ? 'bg-white text-slate-800 shadow-sm rounded'
                      : ''
                      " class="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-800">
                    {{ $t('服务状态历史') }}</button>
                  <!-- <button @click="timeIdClick(1)" :class="timeId == 1
                    ? 'bg-white text-slate-800 shadow-sm rounded'
                    : ''
                    " class="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-800">
                    {{ $t("最近24小时") }}</button><button @click="timeIdClick(2)" :class="timeId == 2
                      ? 'bg-white text-slate-800 shadow-sm rounded'
                      : ''
                      " class="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-800">
                    {{ $t("昨天") }}</button><button @click="timeIdClick(3)" :class="timeId == 3
                      ? 'bg-white text-slate-800 shadow-sm rounded'
                      : ''
                      " class="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-800">
                    {{ $t("前天") }}
                  </button> -->
                </div>
              </div>
              <div class="grid gap-8">
                <div v-show="chartId == 1">
                  <!-- <div class="text-slate-400 text-xs mb-3">{{ $t('节点状态历史') }}</div> -->
                  <div class="flex gap-1 h-32 items-end">
                    <div class="h-32 w-full" id="NodeStatusHistoryChart"></div>
                  </div>
                </div>
                <div v-show="chartId == 2">
                  <!-- <div class="text-slate-400 text-xs mb-3">{{ $t('服务状态历史') }}</div> -->
                  <div class="flex gap-1 h-32 items-end">
                    <div class="h-32 w-full" id="ServiceStatusHistory"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h3 class="text-slate-900 font-bold text-base mb-6 border-b border-slate-100 pb-4">
                {{ $t('网络评级') }}
              </h3>
              <div class="space-y-4 text-sm">
                <div class="flex justify-between">
                  <span class="text-slate-500">{{ $t("IP地址") }}</span><span class="text-slate-900 font-mono">{{
                    nodeinfo.ip
                  }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">{{ $t("VPN检测") }}</span><span class="text-slate-900">-</span>
                </div>
                <div class="text-xs text-slate-400 mt-1 mb-2">
                  {{ $t('请务必关闭VPN，服务测速资源可能会导致收益为 0') }}
                </div>
                <div class="flex justify-between border-t border-slate-100 pt-3">
                  <span class="text-slate-500">{{ $t("运营商信息") }}</span><span class="text-slate-900">{{ nodeinfo.isp ||
                    "-" }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">{{
                    $t("同IP下运行节点数量")
                  }}</span><span class="text-slate-900">{{ nodeinfo.ip_num || 0 }} {{ $t("个") }}</span>
                </div>
                <div class="text-xs text-slate-400 mt-1 mb-2">
                  {{ $t('请不要在同一网络下运行太多的节点，多节点可能会导致所有的节点没收益。如果您带宽足够大，请运行多个节点，请确保节点的上行带宽不少于20Mbps；') }}
                </div>
                <div class="flex justify-between border-t border-slate-100 pt-3">
                  <span class="text-slate-500">{{ $t('上行带宽') }}</span><span class="text-slate-900 font-mono">100
                    Mbps</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">{{ $t('下行带宽') }}</span><span class="text-slate-900 font-mono">300
                    Mbps</span>
                </div>
                <div class="flex justify-between items-center border-t border-slate-100 pt-3">
                  <span class="text-slate-500">{{ $t("NAT类型") }}</span>
                  <div class="flex space-x-2 items-center">
                    <span @click="
                      nodeOpenUrl(
                        'https://help.titanapp.info/titan-network-zhong-wen/4-ce-jia-li-le-ce-shi-wang/wang-luo-pei-zhi-you-hua/zhong-guo-qu-yu/nat-lei-xing-you-hua'
                      )
                      " class="text-[#007AFF] text-xs cursor-pointer hover:underline">{{ $t("NAT 优化指南") }}</span>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4 pt-2">
                  <div class="bg-slate-50 p-3 rounded text-center">
                    <div class="text-slate-500 text-xs mb-2">
                      {{ $t("TCP 类型") }}
                    </div>
                    <div class="flex justify-center gap-1">
                      <div v-if="nodeinfo.nat_tcp === ''">
                        <span class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">{{
                          $t("检测中") }}</span>
                      </div>
                      <div v-else>
                        <span :class="nodeinfo.nat_tcp == 0 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">{{
                            $t("公网IP") }}</span><span :class="nodeinfo.nat_tcp == 1 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT1</span><span
                          :class="nodeinfo.nat_tcp == 2 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT2</span>
                        <span :class="nodeinfo.nat_tcp == 3 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT3</span>
                        <span :class="nodeinfo.nat_tcp == 4 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT4</span>
                      </div>
                    </div>
                  </div>
                  <div class="bg-slate-50 p-3 rounded text-center">
                    <div class="text-slate-500 text-xs mb-2">
                      {{ $t("UDP 类型") }}
                    </div>
                    <div class="flex justify-center gap-1">
                      <div v-if="nodeinfo.nat_udp === ''">
                        <span class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">{{
                          $t("检测中") }}</span>
                      </div>
                      <div v-else>
                        <span class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">{{
                          $t("公网IP") }}</span><span :class="nodeinfo.nat_udp == 1 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT1</span><span
                          :class="nodeinfo.nat_udp == 2 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT2</span>
                        <span :class="nodeinfo.nat_udp == 3 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT3</span>
                        <span :class="nodeinfo.nat_udp == 4 ? 'click-color' : ''"
                          class="text-xs border border-slate-200 bg-white px-2 py-0.5 rounded text-slate-400">NAT4</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="grid grid-cols-3 gap-2 pt-2 text-center text-xs">
                  <div class="bg-slate-50 p-3 rounded">
                    <div class="text-slate-500 mb-1">{{ $t('IPv6') }}</div>
                    <div class="text-slate-700 font-medium mb-1">
                      <span v-if="nodeinfo.ipv6 == ''">{{ $t("未开启") }}</span>
                      <span v-else>{{ $t("已开启") }}</span>
                    </div>
                    <div @click="
                      nodeOpenUrl(
                        'https://help.titanapp.info/titan-network-zhong-wen/4-ce-jia-li-le-ce-shi-wang/wang-luo-pei-zhi-you-hua/zhong-guo-qu-yu/ipv6-wang-luo-you-hua'
                      )
                      " class="text-[#007AFF] cursor-pointer hover:underline">
                      {{ $t("IPv6开启指南") }}
                    </div>
                  </div>
                  <div class="bg-slate-50 p-3 rounded">
                    <div class="text-slate-500 mb-1">{{ $t('UPNP') }}</div>
                    <div class="text-slate-700 font-medium mb-1">
                      <span v-if="!nodeinfo.upnp">{{ $t("未开启") }}</span>
                      <span v-else>{{ $t("已开启") }}</span>
                    </div>
                    <div @click="
                      nodeOpenUrl(
                        'https://help.titanapp.info/titan-network-zhong-wen/4-ce-jia-li-le-ce-shi-wang/wang-luo-pei-zhi-you-hua/zhong-guo-qu-yu/kai-qi-upnp'
                      )
                      " class="text-[#007AFF] cursor-pointer hover:underline">
                      {{ $t("优化指南") }}
                    </div>
                  </div>
                  <div class="bg-slate-50 p-3 rounded">
                    <div class="text-slate-500 mb-1">{{ $t('DMZ') }}</div>
                    <div class="text-slate-700 font-medium mb-1">
                      {{ $t("当前无法自动检测您设备的DMZ状态") }}
                    </div>
                    <div @click="
                      nodeOpenUrl(
                        'https://help.titanapp.info/titan-network-zhong-wen/4-ce-jia-li-le-ce-shi-wang/wang-luo-pei-zhi-you-hua/zhong-guo-qu-yu/kai-qi-dmz'
                      )
                      " class="text-[#007AFF] cursor-pointer hover:underline">
                      {{ $t("优化指南") }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-sm h-full">
              <h3 class="text-slate-900 font-bold text-base mb-6 border-b border-slate-100 pb-4">
                {{ $t("硬件资源评级") }}
              </h3>
              <div class="space-y-6">
                <div>
                  <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    {{ $t("计算资源") }}
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <div class="text-slate-500 text-xs mb-1">
                        {{ $t("本机CPU") }}
                      </div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ nodeinfo.cpu_core }} {{ $t("核心") }}
                      </div>
                    </div>
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <div class="text-slate-500 text-xs mb-1">
                        {{ $t("本机内存") }}
                      </div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ formatGb(nodeinfo.memory || 0) }}
                      </div>
                    </div>
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <div class="text-slate-500 text-xs mb-1">{{ $t("分配CPU") }}</div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ nodeinfo.service_cpu_cores || 0 }} {{ $t("核心") }}
                      </div>
                    </div>
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <div class="text-slate-500 text-xs mb-1">{{ $t("分配内存") }}</div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ formatGb(nodeinfo.service_memory_size || 0) }}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    {{ $t("存储资源") }}
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 col-span-2 md:col-span-1">
                      <div class="text-slate-500 text-xs mb-1">
                        {{ $t("存储类型") }}
                      </div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ nodeinfo.storage_model || "-" }}
                      </div>
                    </div>
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 col-span-2 md:col-span-1">
                      <div class="text-slate-500 text-xs mb-1">
                        {{ $t("总存储空间") }}
                      </div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ formatGb(nodeinfo.storage_space || 0) }}
                      </div>
                    </div>
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 col-span-2 md:col-span-1">
                      <div class="text-slate-500 text-xs mb-1">
                        {{ $t("分配可用存储") }}
                      </div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ formatGb(nodeinfo.service_disk_size || 0) }}
                      </div>
                    </div>
                    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 col-span-2 md:col-span-1">
                      <div class="text-slate-500 text-xs mb-1">
                        {{ $t("服务已用存储") }}
                      </div>
                      <div class="text-slate-900 font-mono font-medium">
                        {{ formatGb(nodeinfo.service_disk_used || 0) }}
                      </div>
                    </div>
                  </div>
                </div>
                <div class="bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-600 leading-relaxed">
                  {{ $t("建议您分配的可用存储空间为您的上行带宽的3倍：例如您的上行带宽为10Mbps，则推荐您分配的存储空间为30GB") }}
                </div>
              </div>
            </div>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 class="text-slate-900 font-bold text-base mb-6 border-b border-slate-100 pb-4">
              {{ $t("流量情况") }}
            </h3>
            <div class="h-64 w-full">
              <div class="recharts-responsive-container" style="width: 100%; height: 100%; min-width: 0px">
                <div id="bandwidthchart" style="height: 256px"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import myModal from "@/components/myModal.vue";
import { mapMutations, mapState } from "vuex";
const echarts = require("echarts");

function wrapNumbersInString1(str) {
  return (str + "").replace(
    /\d+\.\d+|\d+/g,
    (match) => `<span class="time-color1">${match}</span>`
  );
}
import {
  formatGb,
  convertByteSize,
  initTime,
  formatMinute,
  isMobileBrowser,
  formatHtime,
  f8,
} from "@/utils/config";
export default {
  data() {
    return {
      searchValue: "",
      find: false,
      nodeinfo: {},
      text: this.$route.query.text,
      searchValue: "",
      timeId: 1,
      datevalue: this.$dayjs().format("YYYY-MM-DD"),
      valuedata1: "7",
      valuedate: "1",
      formatGb: formatGb,
      formatMinute: formatMinute,
      wrapNumbersInString1: wrapNumbersInString1,
      initTime: initTime,
      chartId: 1,
      servicestatusobj: {
        0: {
          text: "资源审核中",
          entext: "Resource Audit",
          color: "#222222",
          zhTitle:
            "正在等待客户审核资源中，最长不超过24小时，审核通过后将会自动部署。",
          enTitle:
            "The resources are currently waiting for customer review, which may take no longer than 24 hours. They will be automatically deployed after the review is passed.",
        },
        1: {
          text: "运行中",
          entext: "Running",
          color: "#222222",
          zhTitle: "节点状态良好，赚取收益中。",
          enTitle: "The node is in good condition and earning profits.",
        },
        2: {
          text: "资源审核中",
          entext: "Resource Audit",
          color: "#222222",
          zhTitle: "正在审核资源中，预计12-24小时，审核通过后将会自动部署。",
          enTitle:
            "The resources are being reviewed and it is expected to take 12-24 hours. They will be automatically deployed after the review is passed.",
        },
        3: {
          text: "部署中",
          entext: "Deploying",
          color: "#222222",
          zhTitle: "资源符合要求，正在部署服务中，预计24 - 48小时。",
          enTitle:
            "The resources meet the requirements and are being deployed. It is expected to take 24-48 hours.",
        },
        4: {
          text: "部署失败",
          entext: "Deployment Failure",
          color: "#222222",
          texttips: "*NAT不达标",
          texttipsen: "*NAT does not meet the standard",
          zhTitle: "NAT不符合要求，请提升/优化资源。",
          enTitle:
            "NAT does not meet the requirements, please improve/optimize resources.",
        },
        5: {
          text: "部署失败",
          entext: "Deployment Failure",
          color: "#222222",
          texttips: "*区域未开放",
          texttipsen: "*Area not open",
          zhTitle: "资源所在地尚未开放需求，请更换地区参与。",
          enTitle:
            "The resource location is not open for demand yet, please change the region to participate.",
        },
        6: {
          text: "离线",
          entext: "Offline",
          color: "#ef4444",
          zhTitle: "资源已经离线，请检查。",
          enTitle: "The resource is offline, please check.",
        },
        7: {
          text: "部署失败",
          entext: "Deployment Failure",
          color: "#222222",
          texttips: "*无任务",
          texttipsen: "*No missions",
          zhTitle: "当前地区无对应设备的资源需求，请更换地区或设备参与。",
          enTitle:
            "The current region does not have the corresponding device resource requirements. Please change the region or device to participate.",
        },
        8: {
          text: "部署失败",
          entext: "Deployment Failure",
          color: "#222222",
          texttips: "*资源不达标",
          texttipsen: "*Resources not up to standard",
          zhTitle: "资源不符合要求，请更换设备参与。",
          enTitle:
            "The resources do not meet the requirements. Please change the device to participate.",
        },
        9: {
          text: "部署中",
          entext: "Deploying",
          color: "#222222",
          zhTitle: "资源符合要求，正在部署服务中，预计10-30分钟。",
          enTitle:
            "The resources meet the requirements and the service is being deployed. It is expected to take 10-30 minutes.",
        },
        10: {
          text: "资源下线",
          entext: "Resource offline",
          color: "#222222",
          zhTitle: "资源长期未达标，且未做出优化调整，系统已自动清退资源。",
          enTitle:
            "Resources have not met standards for a long time and no optimization adjustments have been made, so the system has automatically cleared the resources.",
        },
        11: {
          text: "环境准备中",
          entext: "Environment preparation",
          color: "#222222",
        },
        12: {
          text: "部署失败",
          entext: "Deployment Failure",
          color: "#222222",
          texttips: "*Mutipass安装/运行失败",
          texttipsen: "*Mutipass installation/running failed",
        },
      },
    };
  },
  components: {
    myModal
  },
  methods: {
    async chartIdClick(n) {
      if (n == this.chartId) return
      this.chartId = n;
      await this.$nextTick()
      this.nodeonlinehistory()
    },
    timeIdClick(n) {
      this.timeId = n;
      this.nodeonlinehistory();
    },
    nodeOpenUrl(url) {
      window.open(url);
    },
    nodeviewmoreClick() {
      if (this.$i18n.locale == "zh") {
        window.open(
          "https://help.titanapp.info/titan-network-zhong-wen/4-ce-jia-li-le-ce-shi-wang/chang-jian-wen-ti/ru-he-ti-gao-jie-dian-shou-yi"
        );
      } else {
        window.open(
          "https://titannet.gitbook.io/titan-network-en/galileo-testnet/f.a.q./how-to-increase-node-rewards"
        );
      }
    },
    timeIdClick(n) {
      this.timeId = n;
      this.nodeonlinehistory();
    },
    getData() {
      this.getnodeinfo();
      this.getnodeincomes();
      this.nodeonlinehistory();
      this.getnodebandwidths();
    },
    getnodeinfo() {
      this.$http
        .get("/api/network/node_info?node_id=" + this.searchValue)
        .then((res) => {
          this.nodeinfo = res || {};
        });
    },
    nodeonlinehistory() {
      const time = this.$dayjs()
        .subtract(this.timeId - 1, "day")
        .format("YYYY-MM-DD");
      this.$http
        .get(
          "/api/network/node_online_history?node_id=" +
          this.searchValue +
          "&date=" +
          time
        )
        .then(async (res) => {
          await this.$nextTick();
          this.NodeStatusHistoryChartBand(res.node_history || []);
          this.NodeStatusHistoryChartchartBand(res.service_history || []);
        });
    },
    getnodeincomes() {
      return;
      this.nodeincomesLoading = true;
      this.$http
        .get(
          "/api/network/node_incomes?node_id=" +
          this.searchValue +
          "&day=" +
          this.valuedata1
        )
        .then((res) => {
          this.nodeincomesLoading = false;
          // this.initCalculatechart(res.list || []);
          this.NodeStatusHistoryChartBand(res.list || []);
          this.NodeStatusHistoryChartchartBand(res.list || []);
        })
        .catch((err) => {
          this.nodeincomesLoading = false;
        });
    },
    getnodebandwidths() {
      this.$http
        .get(
          "/api/network/node_bandwidths?date=" +
          this.$dayjs(this.datevalue).format("YYYY-MM-DD") +
          "&node_id=" +
          this.searchValue
        )
        .then(async (res) => {
          await this.$nextTick();
          this.initBandwidthchart(res.list || []);
        });
    },
    NodeStatusHistoryChartBand(list) {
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
            const title = params[0].axisValue;
            const lines = params.map(item => {
              return `
                ${item.marker}
                ${item.seriesName}：
                ${item.value?.toFixed(2)}
              `+ that.$t("分钟");
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          show: false,
          bottom: "10",
          data: [that.$t("在线分钟数")],
        },
        grid: {
          left: "60",
          right: "20",
          bottom: "30",
          top: "10%",
          containLabel: false,
        },
        xAxis: {
          type: "category",
          show: true,
          data: list.map((item) => item.hour + ":00"),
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
            color: "#94a3b8",
            fontSize: 12,
          },
        },
        yAxis: [
          {
            type: "value",
            show: true,
            axisLine: {
              show: false,
            },
            splitLine: {
              show: false,
              lineStyle: {
                type: "dashed",
              },
            },
            axisLabel: {
              fontSize: 12,
              color: "#94a3b8",
              formatter: function (value, index) {
                return value + that.$t("分钟");
              },
            },
          },
        ],
        series: [
          {
            name: that.$t("在线分钟数"),
            type: "bar",
            data: list.map((item) => item.minutes_online),
            itemStyle: {
              color: "#22C55E",
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("NodeStatusHistoryChart"));
      echarts
        .init(document.getElementById("NodeStatusHistoryChart"))
        .setOption(option);
    },
    NodeStatusHistoryChartchartBand(list) {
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
            const title = params[0].axisValue;
            const lines = params.map(item => {
              return `
                ${item.marker}
                ${item.seriesName}：
                ${item.value?.toFixed(2)}
              `+ that.$t("分钟");
            });
            return [title, ...lines].join('<br/>');
          },
        },

        legend: {
          show: false,
          bottom: "10",
          data: [that.$t("在线分钟数")],
        },
        grid: {
          left: "60",
          right: "20",
          bottom: "30",
          top: "10%",
          containLabel: false,
        },
        xAxis: {
          type: "category",
          data: list.map((item) => item.hour + ":00"),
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
            color: "#94a3b8",
            fontSize: 12,
          },
        },
        yAxis: [
          {
            type: "value",
            show: true,
            axisLine: {
              show: false,
            },
            splitLine: {
              show: false,
              lineStyle: {
                type: "dashed",
              },
            },
            axisLabel: {
              fontSize: 12,
              color: "#94a3b8",
              formatter: function (value, index) {
                return value + that.$t("分钟");
              },
            },
          },
        ],
        series: [
          {
            name: that.$t("在线分钟数"),
            type: "bar",
            data: list.map((item) => item.minutes_online),
            itemStyle: {
              color: "#007AFF",
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("ServiceStatusHistory"));
      echarts
        .init(document.getElementById("ServiceStatusHistory"))
        .setOption(option);
    },
    initBandwidthchart(list) {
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
              return `
                ${item.marker}
                ${item.seriesName}：
                ${item.value?.toFixed(2)} Mbps
              `;
            });
            return [title, ...lines].join('<br/>');
          },
        },
        legend: {
          bottom: "10",
          data: [this.$t("验证上行带宽"), this.$t("实际上行带宽")],
          show: false,
        },
        grid: {
          left: "100",
          right: "20",
          bottom: 30,
          containLabel: false,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: list.map((item) => {
            if (this.valuedate == "1") {
              return initTime(item.created_at * 1000, "HH:mm");
            } else {
              return initTime(item.created_at * 1000, "YYYY-MM-DD");
            }
          }),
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
            color: "#94a3b8",
            fontSize: 12,
          },
          splitLine: {
            show: false,
            lineStyle: {
              type: "dashed",
              color: "#999",
            },
          },
        },
        yAxis: [
          {
            type: "value",
            show: true,
            axisLine: {
              show: false,
            },
            splitLine: {
              show: false,
              lineStyle: {
                type: "dashed",
              },
            },
            axisLabel: {
              fontSize: 12,
              color: "#94a3b8",
              formatter: function (value, index) {
                return value + " Mbps";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("验证上行带宽"),
            type: "bar",
            smooth: false,
            symbol: "none",
            data: list.map((item) => item.bandwidth_up_load),
            itemStyle: {
              color: "#007AFF",
            },
          },
          {
            name: this.$t("验证下行带宽"),
            type: "bar",
            smooth: false,
            symbol: "none",
            data: list.map((item) => item.bandwidth_down_load),
            itemStyle: {
              color: "#22C55E",
            },
          },
        ],
      };
      echarts.dispose(document.getElementById("bandwidthchart"));
      this.bandwidthchart = echarts.init(
        document.getElementById("bandwidthchart")
      );
      this.bandwidthchart.setOption(option);
    },
    R(lang) {
      this.$i18n.locale = this.$i18n.locale == "zh" ? "en" : "zh";
      localStorage.webLang = this.$i18n.locale;
    },
    async searchClick() {
      if (!this.text) return this.$message.error(this.$t("请输入节点ID"));
      try {
        await this.$http.get("/api/network/node_info?node_id=" + this.text, {
        });
        this.searchValue = this.text;
        this.getData();
      } catch { }
    },
  },
  watch: {},
  mounted() {
    if (this.text) {
      this.searchValue = this.text;
      this.getData();
    }
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
.click-color {
  color: #007aff !important;
  background-color: rgba(0, 122, 255, 0.05) !important;
  border: 1px solid #007aff !important;
}

.min-height-serach {
  min-height: calc(100vh - 370px);
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-thumb {
  border-radius: 26px;
  /* box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2); */
  background: #232525;
}

::-webkit-scrollbar-track {
  width: 8px;
}
</style>
<style scoped lang="less">
.text-card-foreground:hover {
  .hz {
    transform: scale(1.1);
  }
}

.hz {
  transition: all0.3s;
}

.hg {
  background-image: linear-gradient(rgb(255, 255, 255) 1px, transparent 1px), linear-gradient(90deg, rgb(255, 255, 255) 1px, transparent 1px);
  background-size: 40px 40px;
}

@media (max-width: 768px) {}
</style>
