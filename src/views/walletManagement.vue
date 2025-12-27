<template>
  <div>
    <main class="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-6 pt-6 md:pt-8 pb-12">
      <div class="w-full space-y-6 animate-in fade-in duration-500">
        <div class="flex flex-col md:flex-row md:items-center justify-between border-b border-titan-border pb-1 gap-4">
          <div class="flex items-center space-x-8">
            <button @click="nodeidtab(1)" :class="nodeidtabColor == 1
              ? 'text-titan-primary border-b-2 border-titan-primary'
              : ''
              " class="text-titan-muted hover:text-white font-medium text-sm pb-3 transition-colors">
              {{ $t("账户总览") }}</button><button @click="nodeidtab(2)" :class="nodeidtabColor == 2
                ? 'text-titan-primary border-b-2 border-titan-primary'
                : ''
                " class="text-titan-muted hover:text-white font-medium text-sm pb-3 transition-colors">
              {{ $t("节点绑定") }}</button><button @click="nodeidtab(3)" :class="nodeidtabColor == 3
                ? 'text-titan-primary border-b-2 border-titan-primary'
                : ''
                " class="text-titan-muted hover:text-white font-medium text-sm pb-3 transition-colors">
              {{ $t("节点管理") }}
            </button>
          </div>
          <!-- <div class="pb-2">
            <button
              class="flex items-center space-x-2 px-3 py-1.5 border border-titan-border rounded text-xs text-titan-muted hover:text-white hover:border-titan-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-user w-3 h-3" aria-hidden="true">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg><span>{{ $t("填写邀请码") }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-circle-question-mark w-3 h-3 opacity-50" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <path d="M12 17h.01"></path>
              </svg>
            </button>
          </div> -->
        </div>
        <div
          class="w-full bg-[#13151A] border border-titan-border rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center space-y-3 md:space-y-0 md:space-x-4">
          <div class="flex items-center space-x-4 w-full">
            <div class="w-10 h-10 rounded-full bg-[#1F2229] flex items-center justify-center flex-shrink-0"><svg
                xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-user w-5 h-5 text-titan-muted" aria-hidden="true">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg></div>
            <div class="overflow-hidden">
              <div class="text-titan-muted text-xs mb-1">{{ $t("登录账户") }}</div>
              <div class="text-[#22C55E] font-mono text-sm md:text-base break-all">
                {{ address }}</div>
            </div>
          </div>
        </div>
        <div v-if="nodeidtabColor == 1" class="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 bg-[#13151A] border border-titan-border rounded-xl p-4 md:p-6">
              <div class="flex items-center space-x-2 mb-6">
                <h3 class="text-white font-bold text-base">{{ $t("收益数据") }}</h3><svg xmlns="http://www.w3.org/2000/svg" width="24"
                  height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"
                  class="lucide lucide-circle-question-mark w-4 h-4 text-titan-muted cursor-help" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                  <path d="M12 17h.01"></path>
                </svg>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-[#0B0C10] border border-titan-border rounded-lg p-5">
                  <div class="text-titan-muted text-xs mb-2">{{ $t("总收益") }}</div>
                  <div class="text-white font-bold text-xl font-mono"> {{
                      f8(
                        formatNumber(
                          userinfo.received_income +
                          userinfo.lock_income +
                          userinfo.remainder_income +
                          userinfo.be_received_income || 0
                        )
                      )
                    }} FIL</div>
                </div>
                <div class="bg-[#0B0C10] border border-titan-border rounded-lg p-5">
                  <div class="text-titan-muted text-xs mb-2">{{ $t("待领取") }}</div>
                  <div class="text-[#22C55E] font-bold text-xl font-mono">{{ f8(formatNumber(userinfo.remainder_income || 0)) }} FIL</div>
                </div>
                <div class="bg-[#0B0C10] border border-titan-border rounded-lg p-5">
                  <div class="text-titan-muted text-xs mb-2">{{ $t("已领取") }}</div>
                  <div class="text-white font-bold text-xl font-mono"> {{ f8(formatNumber(userinfo.received_income || 0)) }} FIL</div>
                </div>
                <div class="bg-[#0B0C10] border border-titan-border rounded-lg p-5">
                  <div class="text-titan-muted text-xs mb-2">{{ $t("锁仓收益") }}</div>
                  <div class="text-titan-primary font-bold text-xl font-mono">{{
                      f8(
                        formatNumber(
                          userinfo.lock_income + userinfo.be_received_income ||
                          0
                        )
                      )
                    }} TNT4</div>
                </div>
              </div>
            </div>
            <div class="bg-[#13151A] border border-titan-border rounded-xl p-4 md:p-6">
              <h3 class="text-white font-bold text-base mb-6">{{ $t("设备总览") }}</h3>
              <div class="space-y-6">
                <div class="flex justify-between items-center pb-4 border-b border-titan-border/50">
                  <div class="flex items-center space-x-3 text-titan-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                      class="lucide lucide-monitor w-4 h-4" aria-hidden="true">
                      <rect width="20" height="14" x="2" y="3" rx="2"></rect>
                      <line x1="8" x2="16" y1="21" y2="21"></line>
                      <line x1="12" x2="12" y1="17" y2="21"></line>
                    </svg><span class="text-sm">{{ $t('设备总量') }}</span>
                  </div>
                  <span class="text-white font-bold">{{ userinfo.nodes || 0 }}</span>
                </div>
                <div class="flex justify-between items-center pb-4 border-b border-titan-border/50">
                  <div class="flex items-center space-x-3 text-titan-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                      class="lucide lucide-wifi w-4 h-4" aria-hidden="true">
                      <path d="M12 20h.01"></path>
                      <path d="M2 8.82a15 15 0 0 1 20 0"></path>
                      <path d="M5 12.859a10 10 0 0 1 14 0"></path>
                      <path d="M8.5 16.429a5 5 0 0 1 7 0"></path>
                    </svg><span class="text-sm">{{
                      $t('在线数量')
                    }}</span>
                  </div>
                  <span class="text-[#22C55E] font-bold">{{
                    userinfo.online_nodes || 0
                  }}</span>
                </div>
                <div class="flex justify-between items-center pb-4 border-b border-titan-border/50">
                  <div class="flex items-center space-x-3 text-titan-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                      class="lucide lucide-wifi-off w-4 h-4" aria-hidden="true">
                      <path d="M12 20h.01"></path>
                      <path d="M8.5 16.429a5 5 0 0 1 7 0"></path>
                      <path d="M5 12.859a10 10 0 0 1 5.17-2.69"></path>
                      <path d="M19 12.859a10 10 0 0 0-2.007-1.523"></path>
                      <path d="M2 8.82a15 15 0 0 1 4.177-2.643"></path>
                      <path d="M22 8.82a15 15 0 0 0-11.288-3.764"></path>
                      <path d="m2 2 20 20"></path>
                    </svg><span class="text-sm">{{ $t("离线数量") }}</span>
                  </div>
                  <span class="text-red-500 font-bold">{{
                    userinfo.offline_nodes || 0
                  }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex items-center space-x-3 text-titan-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                      class="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
                      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path>
                      <path d="M12 9v4"></path>
                      <path d="M12 17h.01"></path>
                    </svg><span class="text-sm">{{ $t("异常数量") }}</span>
                  </div>
                  <span class="text-orange-500 font-bold">{{
                    userinfo.abnormal_nodes || 0
                  }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[#13151A] border border-titan-border rounded-xl p-4 md:p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-white font-bold text-base">{{ $t("节点收益趋势") }}</h3>
              <my-select v-model="valuedata" :options="optionsdata" />
            </div>
            <div class="h-[350px] w-full">
              <div style="width: 100%; height: 100%" id="storechart"></div>
            </div>
          </div>
        </div>
        <div v-if="nodeidtabColor == 2">
          <div
            class="w-full bg-[#13151A] border border-titan-border rounded-xl p-8  min-h-[500px]">
            <h2 class="text-white font-bold text-lg mb-10 pl-2 border-l-4 border-titan-primary">
              {{ $t("设备绑定流程") }}
            </h2>
            <div class="flex flex-col md:flex-row gap-6 mb-12 relative">
              <div class="flex-shrink-0 relative z-10 pt-1">
                <div
                  class="w-8 h-8 rounded-full bg-titan-primary flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(0,122,255,0.4)] ring-4 ring-[#007AFF]/10">
                  1
                </div>
                <div
                  class="absolute top-8 left-1/2 -translate-x-1/2 w-0.5 h-full bg-titan-border/50 -z-10 hidden md:block"
                  style="height: calc(100% + 24px)"></div>
              </div>
              <div class="flex-grow max-w-5xl">
                <h3 class="text-white font-bold text-base mb-1">{{ $t("获取Key") }}</h3>
                <p class="text-titan-muted text-xs mb-6">{{ $t("您的Key") }}</p>
                <div
                  class="w-full bg-[#0B0C10] border border-titan-border rounded-lg h-16 flex items-center justify-between px-6 relative group transition-colors hover:border-titan-primary/30">
                  <span class="text-white font-mono text-lg font-bold tracking-wider select-all">{{ bindKeyInfor.key
                  }}</span>
                  <div class="relative">
                    <button @click="copyKey(bindKeyInfor.key)"
                      class="w-10 h-10 flex items-center justify-center rounded-lg border transition-all duration-200 bg-[#1F2229] border-titan-border text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10"
                      :title="$t('复制Key')">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-copy w-4 h-4" aria-hidden="true">
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                      </svg>
                    </button>
                    <div
                      class="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#007AFF] text-white text-xs font-bold rounded shadow-lg transform transition-all duration-200 pointer-events-none whitespace-nowrap opacity-0 translate-y-2">
                      {{ $t("复制成功!") }}
                      <div class="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#007AFF] rotate-45">
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex flex-col md:flex-row gap-6">
              <div class="flex-shrink-0 relative z-10 pt-1">
                <div
                  class="w-8 h-8 rounded-full bg-titan-primary flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(0,122,255,0.4)] ring-4 ring-[#007AFF]/10">
                  2
                </div>
              </div>
              <div class="flex-grow max-w-5xl">
                <h3 class="text-white font-bold text-base mb-6">{{ $t("完成绑定") }}</h3>
                <div
                  class="w-full bg-[#0B0C10]/30 border border-titan-border rounded-lg p-6 hover:border-titan-primary/20 transition-colors">
                  <p class="text-titan-muted text-sm leading-7">
                    {{ $t("请在设备上输入获取的Key，并按照设备上的提示完成绑定过程。绑定成功后，设备将显示在下方的设备列表中。") }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="nodeidtabColor == 3">
          <div
            class="w-full bg-[#13151A] border border-titan-border rounded-xl flex flex-col  animate-in fade-in duration-500">
            <div class="flex items-center px-6 pt-6 border-b border-titan-border/50">
              <button @click="addListTab(1)" :class="addListTabid == 1 ? 'text-titan-primary' : ''"
                class="mr-8 pb-4 text-sm font-medium transition-colors relative text-titan-muted hover:text-white">
                {{ $t("全部") }}
                <div v-if="addListTabid == 1"
                  class="absolute bottom-0 left-0 w-full h-0.5 bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.6)]">
                </div>
              </button><button @click="addListTab(2)" :class="addListTabid == 2 ? 'text-titan-primary' : ''"
                class="mr-8 pb-4 text-sm font-medium transition-colors relative text-titan-muted hover:text-white">
                {{ $t("作废") }}
                <div v-if="addListTabid == 2"
                  class="absolute bottom-0 left-0 w-full h-0.5 bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.6)]">
                </div>
              </button><button @click="addListTab(3)" :class="addListTabid == 3 ? 'text-titan-primary' : ''"
                class="mr-8 pb-4 text-sm font-medium transition-colors relative text-titan-muted hover:text-white">
                PCDN
                <div v-if="addListTabid == 3"
                  class="absolute bottom-0 left-0 w-full h-0.5 bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.6)]">
                </div>
              </button><button @click="addListTab(4)" :class="addListTabid == 4 ? 'text-titan-primary' : ''"
                class="mr-8 pb-4 text-sm font-medium transition-colors relative text-titan-muted hover:text-white">
                IP
                <div v-if="addListTabid == 4"
                  class="absolute bottom-0 left-0 w-full h-0.5 bg-titan-primary shadow-[0_0_8px_rgba(0,122,255,0.6)]">
                </div>
              </button>
            </div>
            <div
              class="p-6 flex-wrap flex items-center gap-4 items-center border-b border-titan-border/50 bg-[#0B0C10]/30 z-30 relative">
              <mySelect class="w-full md:w-auto" :options="Nodeoptions" v-model="nodeTypevalue" :placeholder="$t('请选择')" />
              <div class="w-full md:w-auto">
                <div class="relative">
                  <input :placeholder="nodeTypevalue == 'node_id'
                    ? $t('输入节点ID')
                    : nodeTypevalue == 'mac'
                      ? $t('请输入MAC')
                      : $t('请输入节点IP')
                    " v-model="nodeID"
                    class="w-full bg-[#0B0C10] border-solid border border-titan-border rounded-lg pl-4 pr-4 py-2 text-sm text-white focus:outline-none focus:border-titan-primary/50 transition-colors"
                    type="text" />
                </div>
              </div>
              <mySelect class="w-full md:w-auto" v-if="addListTabid == 1" :options="StateOtions" v-model="stateType" :placeholder="$t('请选择')" />
              <mySelect class="w-full md:w-auto" v-if="stateType == 1 && addListTabid != 2" :options="options" v-model="value"
                :placeholder="$t('请选择')" />
              <mySelect class="w-full md:w-auto" v-if="stateType == 2 && addListTabid != 2" :options="tastOptions" v-model="taskValue"
                :placeholder="$t('请选择')" />
              <mySelect class="w-full md:w-auto" v-if="stateType == 2 && addListTabid != 2" :options="allStatesoptions" v-model="allStatesvalue"
                :placeholder="$t('请选择')" />
              <div class="md:col-span-3 flex space-x-3">
                <button @click="nodeIDClick"
                  class="px-6 py-2 bg-titan-primary hover:bg-blue-600 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center min-w-[80px]">
                  {{ $t("搜索") }}</button><button @click="resetSearch"
                  class="px-6 py-2 bg-[#1F2229] hover:bg-[#2A2E37] text-white text-sm font-medium rounded-lg border border-titan-border transition-all flex items-center justify-center min-w-[80px]">
                  {{ $t("重置") }}
                </button>
              </div>
              <div v-if="addListTabid == 1" style="margin-left: auto" class="md:col-span-2 flex justify-end">
                <button @click="timesValue = timesValue == '0' ? '1' : '0'"
                  class="flex items-center space-x-2 text-sm text-titan-muted hover:text-white transition-colors">
                  <span>{{
                    timesValue == "0" ? $t("按创建时间") : $t("按最后在线时间")
                  }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-funnel w-3 h-3" aria-hidden="true">
                    <path
                      d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z">
                    </path>
                  </svg>
                </button>
              </div>
            </div>
            <!--  -->
            <div class=" w-full overflow-hidden relative">
              <div v-loading="addListTabid != 2 ? nodeListLoading : nodeListLoading1"
                class="w-full min-h-[300px]   scrollbar-thin overflow-x-auto scrollbar-thumb-titan-border scrollbar-track-transparent">
                <table v-if="addListTabid != 2" class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-[#0B0C10] text-titan-muted text-xs border-b border-titan-border">
                      <th
                        class="p-4 font-normal whitespace-nowrap left-0 bg-[#0B0C10] z-20 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.5)]">
                        {{ $t("节点ID") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap min-w-[150px]">
                        {{ $t("备注") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("节点状态") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("服务任务") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("服务状态") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">{{ $t("节点IP") }}</th>
                      <th class="p-4 font-normal whitespace-nowrap">{{ $t("MAC地址") }}</th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("NAT类型(TCP)") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("NAT类型(UDP)") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("上行带宽") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("上行使用率") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("创建时间") }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t("累计收益") }}
                      </th>
                      <th
                        class="p-4 font-normal whitespace-nowrap sticky right-0 bg-[#0B0C10] z-20 shadow-[-15px_0_20px_-5px_rgba(0,0,0,0.8),-6px_0_16px_-4px_rgba(0,122,255,0.6)] text-center w-[180px]">
                        {{ $t("操作") }}
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-titan-border/40">
                    <tr class="hover:bg-white/[0.02] group transition-colors" :key="item.node_id"
                      v-for="(item, index) in nodeList">
                      <td
                        class="p-4 left-0 bg-[#13151A] group-hover:bg-[#16181D] z-10 border-r border-titan-border/20 align-top">
                        <div class="w-[140px] break-all font-mono text-xs text-white leading-relaxed"
                          :title="item.node_id">
                          {{ item.node_id }}
                        </div>
                      </td>
                      <td class="p-4 align-middle">
                        <div
                          class="flex items-start space-x-2 text-titan-muted text-xs group/edit cursor-pointer hover:text-white transition-colors mt-0.5">
                          <template v-if="!item.isEdit">
                            <el-tooltip effect="dark" :content="item.node_name" placement="top">
                              <span class="ov1 break-all max-w-[120px]">{{ item.node_name || '-' }}</span>
                            </el-tooltip>
                            <svg xmlns="http://www.w3.org/2000/svg" @click="
                              editNodeName(item, index, 'pc')
                              " width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                              stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                              class="lucide lucide-pen w-3 h-3 text-titan-primary flex-shrink-0 mt-0.5"
                              aria-hidden="true">
                              <path
                                d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z">
                              </path>
                            </svg>
                          </template>
                          <template v-else>
                            <input class="edit-input" @blur="blurNodeName(item, index)" style="width: 100%"
                              maxlength="60" :class="'pc' + item.node_id" v-model="item.editName" />
                          </template>
                        </div>
                      </td>
                      <td class="p-4 align-middle">
                        <span
                          class="px-2 py-1 rounded text-xs font-medium border bg-red-500/10 text-red-500 border-red-500/20"
                          v-if="item.status == 2">{{ $t("离线") }}</span>
                        <span
                          class="px-2 py-1 rounded text-xs font-medium border w-fit bg-green-500/10 text-green-500 border-green-500/20"
                          v-if="item.status == 1">{{ $t("运行中") }}</span>
                        <span
                          class="px-2 py-1 rounded text-xs font-medium border w-fit bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                          v-if="item.status == 0">{{ $t("故障") }}</span>
                      </td>
                      <td class="p-4 align-middle">
                        <div class="flex flex-col gap-1">
                          <span class="text-xs text-white">{{
                            taskMap[item.business_id]
                              ? $t("任务") + taskMap[item.business_id]
                              : $t("无任务")
                          }}</span>
                          <span v-if="item.business_list?.length > 1"
                            class="px-1 py-[2px] rounded text-[9px] font-medium border w-fit bg-emerald-500/10 text-emerald-500 border-emerald-500/20 whitespace-nowrap">{{
                              $t("多任务") }}</span>
                        </div>
                      </td>
                      <td class="p-4 whitespace-nowrap align-middle">
                        <div class="flex flex-col gap-1">
                          <span :style="{
                            color: servicestatusobj[item.service_status]?.color,
                          }" class="text-xs text-white">{{
                            $i18n.locale == "zh"
                              ? servicestatusobj[item.service_status]
                                ?.text
                              : servicestatusobj[item.service_status]
                                ?.entext
                          }}</span>
                        </div>
                      </td>
                      <td class="p-4 text-xs text-titan-muted font-mono align-middle">
                        {{ item.ip }}
                      </td>
                      <td class="p-4 text-xs text-titan-muted font-mono align-middle">
                        {{ item.mac_address }}
                      </td>
                      <td class="p-4 text-xs text-white align-middle">
                        <span v-if="item.nat_tcp === ''">{{
                          $t("空")
                        }}</span>
                        <span v-if="item.nat_tcp === '0'">{{
                          $t("公网IP")
                        }}</span>
                        <span v-if="item.nat_tcp == '1'">NAT1</span>
                        <span v-if="item.nat_tcp == '2'">NAT2</span>
                        <span v-if="item.nat_tcp == '3'">NAT3</span>
                        <span v-if="item.nat_tcp == '4'">NAT4</span>
                      </td>
                      <td class="p-4 text-xs text-white align-middle">
                        <span v-if="item.nat_udp === ''">{{
                          $t("空")
                        }}</span>
                        <span v-if="item.nat_udp === '0'">{{
                          $t("公网IP")
                        }}</span>
                        <span v-if="item.nat_udp == '1'">NAT1</span>
                        <span v-if="item.nat_udp == '2'">NAT2</span>
                        <span v-if="item.nat_udp == '3'">NAT3</span>
                        <span v-if="item.nat_udp == '4'">NAT4</span>
                      </td>
                      <td class="p-4 text-xs text-white font-mono align-middle">
                        {{ item.bandwidth_up_press }}Mbps
                      </td>
                      <td class="p-4 text-xs text-white font-mono align-middle">
                        {{ item.bandwidth_up_load }}Mbps
                      </td>
                      <td class="p-4 text-xs text-titan-muted font-mono whitespace-nowrap align-middle">
                        {{ initTime(item.created_at * 1000, "YYYY-MM-DD") }}
                      </td>
                      <td class="p-4 text-xs text-white font-bold align-middle whitespace-nowrap">
                        {{ formatNumber(item.income || 0) }} FIL
                      </td>
                      <td
                        class="p-4 sticky right-0 bg-[#13151A] group-hover:bg-[#16181D] shadow-[-15px_0_20px_-5px_rgba(0,0,0,0.8),-6px_0_16px_-4px_rgba(0,122,255,0.6)] align-middle z-[100]">
                        <div class="flex items-center justify-center space-x-2">
                          <button @click="viewdetail(item.node_id)"
                            class="px-3 py-1 bg-[#1F2229] hover:bg-white hover:text-black border border-titan-border text-white text-xs rounded transition-all whitespace-nowrap">
                            {{ $t("详情") }}
                          </button>
                          <div class="relative action-dropdown-container">
                            <button @click.stop="item.showMenu = !item.showMenu"
                              class="flex items-center space-x-1 px-2 py-1 transition-all text-xs whitespace-nowrap rounded-md text-titan-primary bg-titan-primary/10 font-medium">
                              <span>{{ $t("更多操作") }}</span><svg xmlns="http://www.w3.org/2000/svg" width="24"
                                height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round"
                                :class="item.showMenu ? 'rotate-180' : ''"
                                class="lucide lucide-chevron-down w-3 h-3 transition-transform " aria-hidden="true">
                                <path d="m6 9 6 6 6-6"></path>
                              </svg>
                            </button>
                            <div v-if="item.showMenu" @click.stop="item.showMenu = false"
                              class="absolute right-0 top-full mt-1 w-28 bg-[#1F2229] border border-titan-border rounded-lg shadow-xl z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                              <button @click="ReplacementserviceBtn(item)"
                                class="w-full text-left px-4 py-2 text-xs text-titan-muted hover:bg-titan-primary hover:text-white transition-colors">
                                {{ $t("更换业务") }}</button><button @click="Nodeinvalidationbtn(item.node_id)"
                                class="w-full text-left px-4 py-2 text-xs text-titan-muted hover:bg-titan-primary hover:text-white transition-colors">
                                {{ $t("节点作废") }}</button>
                              <!-- <button v-if="item.business_id != -1" @click="loadtestingdetailbtn(item)"
                                class="w-full text-left px-4 py-2 text-xs text-titan-muted hover:bg-titan-primary hover:text-white transition-colors">
                                压力测试</button> -->
                              <button @click="RegionalRestrictionsbtn(item)"
                                class="w-full text-left px-4 py-2 text-xs text-titan-muted hover:bg-titan-primary hover:text-white transition-colors">
                                {{ $t("区域限制") }}
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>

                </table>
                <table v-else class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-[#0B0C10] text-titan-muted text-xs border-b border-titan-border">
                      <th
                        class="p-4 font-normal whitespace-nowrap left-0 bg-[#0B0C10] z-20 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.5)]">
                        {{ $t('节点ID') }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap min-w-[150px]">
                        {{ $t('备注') }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t('作废原因') }}
                      </th>
                      <th class="p-4 font-normal whitespace-nowrap">
                        {{ $t('清退时间') }}
                      </th>
                      <th
                        class="p-4 font-normal whitespace-nowrap sticky right-0 bg-[#0B0C10] z-20 shadow-[-15px_0_20px_-5px_rgba(0,0,0,0.8),-6px_0_16px_-4px_rgba(0,122,255,0.6)] text-center w-[180px]">
                        {{ $t('操作') }}
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-titan-border/40">
                    <tr class="hover:bg-white/[0.02] group transition-colors" :key="item.node_id"
                      v-for="(item, index) in nodeList1">
                      <td
                        class="p-4 left-0 bg-[#13151A]  group-hover:bg-[#16181D] z-10 border-r border-titan-border/20 align-top">
                        <div class="break-all font-mono md:w-auto w-[100px] text-xs text-white leading-relaxed" 
                          :title="item.node_id">
                          {{ item.node_id }}
                        </div>
                      </td>
                      <td class="p-4 align-middle">
                        <div
                          class="flex items-start space-x-2 text-titan-muted text-xs group/edit cursor-pointer hover:text-white transition-colors mt-0.5">
                          <template v-if="!item.isEdit">
                            <el-tooltip effect="dark" :content="item.node_name" placement="top">
                              <span class="ov1 break-all max-w-[120px]">{{ item.node_name || '-' }}</span>
                            </el-tooltip>
                            <svg xmlns="http://www.w3.org/2000/svg" @click="
                              editNodeName(item, index, 'pc')
                              " width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                              stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                              class="lucide lucide-pen w-3 h-3 text-titan-primary flex-shrink-0 mt-0.5"
                              aria-hidden="true">
                              <path
                                d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z">
                              </path>
                            </svg>
                          </template>
                          <template v-else>
                            <input class="edit-input" @blur="blurNodeName(item, index)" style="width: 100%"
                              maxlength="60" :class="'pc' + item.node_id" v-model="item.editName" />
                          </template>
                        </div>
                      </td>
                      <td class="p-4 align-middle">
                        <div
                          class="flex items-start space-x-2 text-titan-muted text-xs group/edit cursor-pointer hover:text-white transition-colors mt-0.5">
                          <span v-if="item.invalidation_type == 0">{{
                            $t("其他")
                          }}</span>
                          <span v-if="item.invalidation_type == 1">{{
                            $t("运营商监管")
                          }}</span>
                          <span v-if="item.invalidation_type == 2">{{
                            $t("限电")
                          }}</span>
                          <span v-if="item.invalidation_type == 3">{{
                            $t("带宽质量")
                          }}</span>
                          <span v-if="item.invalidation_type == 4">{{
                            $t("长时间离线")
                          }}</span>
                        </div>
                      </td>
                      <td class="p-4 text-xs text-titan-muted font-mono whitespace-nowrap align-middle">
                        {{ initTime(item.created_at * 1000, "YYYY-MM-DD") }}
                      </td>
                      <td
                        class="p-4 sticky right-0 bg-[#13151A] group-hover:bg-[#16181D] shadow-[-15px_0_20px_-5px_rgba(0,0,0,0.8),-6px_0_16px_-4px_rgba(0,122,255,0.6)] align-middle z-[100]">
                        <div class="flex items-center justify-center space-x-2">
                          <button @click="viewdetail(item.node_id)"
                            class="px-3 py-1 bg-[#1F2229] hover:bg-white hover:text-black border border-titan-border text-white text-xs rounded transition-all whitespace-nowrap">
                            {{ $t('详情') }}
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <NoData class="w-full"
                  v-if="(addListTabid != 2 ? !nodeListLoading : !nodeListLoading1) && !page.total" />
              </div>
            </div>
            <div class="paginationboxtest4 paginationboxtest4pc" v-if="page.total">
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
            <div class="paginationboxtest4 paginationboxtest4h5" v-if="page.total">
              <div class="total-number">
                <span>{{ $t("共") }}</span>
                <span> {{ page.total }} </span>
                <span>{{ $t("条数据") }}</span>
              </div>
              <div class="content">
                <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                  :page-sizes="[10, 20, 25, 50, 100]" :current-page="page.current" :page-size="page.pageSize"
                  layout="prev, pager, next, jumper" :total="page.total">
                </el-pagination>
              </div>
            </div>
            <!-- <div
              v-if="page.total"
              class="px-6 py-4 content border-t border-titan-border flex flex-col md:flex-row items-center justify-between text-xs bg-[#0B0C10]/50 rounded-b-xl">
              <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                :page-sizes="[10, 20, 25, 50, 100]" :current-page="page.current" :page-size="page.pageSize"
                layout="sizes, prev, pager, next, jumper" :total="page.total">
              </el-pagination>
            </div> -->
          </div>
        </div>
      </div>
    </main>
    <my-modal width="90%" maxWidth="402px" :show.sync="codeShow">
      <div class="codeShowCont">
        <div class="invitation-modal-title">{{ $t("填写邀请码") }}</div>
        <input class="invitation-input" v-model="bindcode" :placeholder="$t('请输入')" maxlength="8" />
        <div class="invitation-click">
          <div @click="bindCodeClick">{{ $t("确定") }}</div>
        </div>
      </div>
    </my-modal>
    <my-modal width="90%" maxWidth="615px" :show.sync="NodeinvalidationShow">
      <div class="bg-[#13151A] border border-titan-border rounded-xl w-full shadow-2xl relative flex flex-col">
        <div class="p-6 pb-2 flex items-center justify-between">
          <h2 class="text-xl font-bold text-white">{{ $t("节点作废") }}</h2><button @click="NodeinvalidationShow = false"
            class="text-titan-muted hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg"
              width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x w-5 h-5" aria-hidden="true">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg></button>
        </div>
        <div class="p-6 pt-4 space-y-6">
          <div class="text-sm"><span class="text-white font-medium">{{ $t("节点 ID") }}: {{ nodeidShow }}</span><span
              class="text-titan-muted font-mono"></span></div>
          <div class="bg-[#EF4444] rounded-lg p-4 flex items-center space-x-3 text-white shadow-lg shadow-red-500/20">
            <div class="bg-white rounded-full p-0.5 shrink-0 w-5 h-5 flex items-center justify-center"><span
                class="text-[#EF4444] font-bold text-xs">i</span></div><span
              class="text-sm font-medium leading-tight">{{
                $t("节点作废后重新上机需要重新绑定") }}</span>
          </div>
          <div>
            <div class="text-titan-muted text-sm mb-3">{{ $t("作废原因") }}</div>
            <div class="space-y-3">
              <div @click="reasonsforClick(1, 1)"
                class="bg-[#1F2229] border border-titan-border rounded-lg p-4 flex items-center cursor-pointer hover:border-titan-primary/50 transition-colors">
                <div :class="reasonsforColor == 1 ? 'border-titan-primary' : ''"
                  class="w-5 h-5 rounded-full border flex items-center justify-center mr-3 transition-colors border-titan-muted">
                  <div v-if="reasonsforColor == 1"
                    class="w-2.5 h-2.5 rounded-full bg-titan-primary shadow-[0_0_5px_rgba(0,122,255,0.8)]"></div>
                </div><span class="text-sm text-white">{{ $t("运营商监管") }}</span>
              </div>
              <div @click="reasonsforClick(2, 2)" :class="reasonsforColor == 2 ? 'border-titan-primary' : ''"
                class="bg-[#1F2229] border border-titan-border rounded-lg p-4 flex items-center cursor-pointer hover:border-titan-primary/50 transition-colors">
                <div
                  class="w-5 h-5 rounded-full border flex items-center justify-center mr-3 transition-colors border-titan-muted">
                  <div v-if="reasonsforColor == 2"
                    class="w-2.5 h-2.5 rounded-full bg-titan-primary shadow-[0_0_5px_rgba(0,122,255,0.8)]"></div>
                </div><span class="text-sm text-white">{{ $t("限电") }}</span>
              </div>
              <div @click="reasonsforClick(3, 3)" :class="reasonsforColor == 3 ? 'border-titan-primary' : ''"
                class="bg-[#1F2229] border border-titan-border rounded-lg p-4 flex items-center cursor-pointer hover:border-titan-primary/50 transition-colors">
                <div
                  class="w-5 h-5 rounded-full border flex items-center justify-center mr-3 transition-colors border-titan-muted">
                  <div v-if="reasonsforColor == 3"
                    class="w-2.5 h-2.5 rounded-full bg-titan-primary shadow-[0_0_5px_rgba(0,122,255,0.8)]"></div>

                </div><span class="text-sm text-white">{{ $t("带宽质量") }}</span>
              </div>
              <div @click="reasonsforClick(4, 4)" :class="reasonsforColor == 4 ? 'border-titan-primary' : ''"
                class="bg-[#1F2229] border border-titan-border rounded-lg p-4 flex items-center cursor-pointer hover:border-titan-primary/50 transition-colors">
                <div
                  class="w-5 h-5 rounded-full border flex items-center justify-center mr-3 transition-colors border-titan-muted">
                  <div v-if="reasonsforColor == 4"
                    class="w-2.5 h-2.5 rounded-full bg-titan-primary shadow-[0_0_5px_rgba(0,122,255,0.8)]"></div>

                </div><span class="text-sm text-white">{{ $t("长时间离线") }}</span>
              </div>
              <div @click="reasonsforClick(5, 0)" :class="reasonsforColor == 5 ? 'border-titan-primary' : ''"
                class="bg-[#1F2229] border border-titan-border rounded-lg p-4 flex items-center cursor-pointer hover:border-titan-primary/50 transition-colors">
                <div
                  class="w-5 h-5 rounded-full border flex items-center justify-center mr-3 transition-colors border-titan-muted">
                  <div v-if="reasonsforColor == 5"
                    class="w-2.5 h-2.5 rounded-full bg-titan-primary shadow-[0_0_5px_rgba(0,122,255,0.8)]"></div>
                </div><span class="text-sm text-white">{{ $t("其他") }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 pt-2 flex justify-center pb-8"><button :class="loadingBtn ? 'loading' : ''"
            @click="setnodeinvalidationClick"
            class="px-12 py-2.5 bg-titan-primary hover:bg-blue-600 text-white font-bold text-sm rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-95">{{
              $t("确定") }}</button>
        </div>
      </div>
    </my-modal>
    <my-modal width="90%" maxWidth="648px" :show.sync="Replacementservice">
      <div
        class="bg-[#13151A] border border-titan-border rounded-xl w-full shadow-2xl relative flex flex-col max-h-[90vh] overflow-y-auto">
        <div
          class="p-6 border-b border-titan-border/50 flex items-center justify-between sticky top-0 bg-[#13151A] z-10">
          <h2 class="text-xl font-bold text-white">{{ $t("更换业务") }}</h2>
          <button @click="Replacementservice = false" class="text-titan-muted hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="lucide lucide-x w-5 h-5" aria-hidden="true">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>
        <div class="p-6 space-y-6">
          <div class="text-sm">
            <span class="text-white font-medium">{{ $t("节点 ID") }}: </span><span class="text-titan-muted font-mono">{{
              selectItem.node_id
            }}</span>
          </div>
          <p class="text-titan-muted text-xs leading-relaxed">
            {{ $t("更换任务后，当前运行的业务将会停止。新的业务调度需要一定的时间，在此期间可能会影响您的节点收益。") }}
          </p>
          <div class="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start space-x-3">
            <div class="shrink-0 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-triangle-alert w-5 h-5 text-red-500 fill-red-500/10" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path>
                <path d="M12 9v4"></path>
                <path d="M12 17h.01"></path>
              </svg>
            </div>
            <p class="text-red-400 text-xs leading-relaxed font-medium pt-0.5">
              {{ $t("重要提示：频繁切换业务可能会导致节点信誉分降低，从而影响任务分配的优先级。请谨慎操作！") }}
            </p>
          </div>
          <p class="text-titan-muted text-xs leading-relaxed">
            {{ $t("* 业务切换过程通常需要 5-10 分钟，请耐心等待。") }}
          </p>
          <div class="relative space-y-2">
            <div class="bg-[#0B0C10] border border-titan-border rounded-lg p-5">
              <h3 class="text-white font-bold text-sm mb-4">{{ $t("当前任务") }}</h3>
              <div class="flex justify-between text-xs text-titan-muted border-b border-titan-border/50 pb-2 mb-2">
                <span>{{ $t("业务类型") }}</span><span>{{ $t("实例数量") }}</span>
              </div>
              <div class="flex justify-between text-sm text-white" v-for="(item, index) in curlist" :key="index">
                <span>
                  {{
                    taskMap[item.business_id]
                      ? taskMap[item.business_id]
                      : $t("无任务")
                  }}</span><span class="font-mono">{{ item.num || 0 }}</span>
              </div>
            </div>
            <div class="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 mt-1">
              <div
                class="w-8 h-8 rounded-full bg-[#13151A] border border-titan-primary flex items-center justify-center shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                  class="lucide lucide-arrow-down w-5 h-5 text-titan-primary" aria-hidden="true">
                  <path d="M12 5v14"></path>
                  <path d="m19 12-7 7-7-7"></path>
                </svg>
              </div>
            </div>
            <div class="bg-[#0B0C10] border border-titan-border rounded-lg p-5 pt-8">
              <h3 class="text-white font-bold text-sm mb-4">{{ $t("目标任务") }}</h3>
              <div @click="replacetaskClick('')"
                class="bg-[#1F2229]/50 border border-titan-border rounded px-4 py-3 flex items-center space-x-3 cursor-pointer">
                <div
                  class="w-4 h-4 rounded-full border border-titan-primary flex items-center justify-center bg-titan-primary/10">
                  <div v-if="replacetask === ''" class="w-2 h-2 rounded-full bg-titan-primary"></div>
                </div>
                <span class="text-sm text-white">{{ $t("不更换") }}</span>
              </div>
              <div @click="replacetaskClick(item.business_id)" v-for="(item, index) in replacelist" :key="index"
                class="bg-[#1F2229]/50 border border-titan-border rounded px-4 py-3 flex items-center space-x-3 cursor-pointer">
                <div
                  class="w-4 h-4 rounded-full border border-titan-primary flex items-center justify-center bg-titan-primary/10">
                  <div v-if="replacetask === item.business_id" class="w-2 h-2 rounded-full bg-titan-primary"></div>
                </div>
                <span class="text-sm text-white">{{ $t("任务") }} {{ taskMap[item.business_id] }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 pt-0 flex justify-center">
          <button @click="changeTask" :class="loadingBtn ? 'loading' : ''"
            class="px-10 py-2.5 bg-titan-primary hover:bg-blue-600 text-white font-bold text-sm rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-95">
            {{ $t('确定') }}
          </button>
        </div>
      </div>
    </my-modal>
    <my-modal width="90%" maxWidth="909px" :show.sync="RegionalRestrictions">
      <div class="bg-[#13151A] border border-titan-border rounded-xl w-full shadow-2xl relative flex flex-col">
        <div class="p-6 pb-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-white">{{ $t('区域限制') }}</h2><button @click="RegionalRestrictions = false"
            class="text-titan-muted hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg"
              width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x w-5 h-5" aria-hidden="true">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg></button>
        </div>
        <div class="px-6 py-4 space-y-8">
          <div class="text-sm"><span class="text-white font-medium">{{ $t('节点 ID') }}: </span><span
              class="text-titan-muted font-mono">{{ selectItem.node_id }}</span></div>
          <div>
            <div class="grid grid-cols-3 mb-4 text-titan-muted text-sm font-medium">
              <div class="text-left">{{ $t('任务') }}</div>
              <div class="text-center md:text-left md:pl-8">{{ $t('运营商') }}</div>
              <div class="text-right">{{ $t('跨省调度') }}</div>
            </div>
            <div v-for="(item, index) in regionalList" :key="index"
              class="grid grid-cols-3 items-center text-sm border-t border-titan-border/50 pt-4">
              <div class="text-white text-left font-medium">{{
                taskMap[item.business_id]
                  ? taskMap[item.business_id]
                  : $t("无任务")
              }}</div>
              <div class="text-white text-center md:text-left md:pl-8">{{ item.isp }}</div>
              <div class="flex justify-end">
                <el-switch v-model="item.is_trans_prov" active-color="#007aff" inactive-color="#292f37">
                </el-switch>
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 pt-2 flex justify-center pb-8"><button :class="[
          loadingBtn ? 'loading' : '',
          regionalList.length === 0 ? 'disabled' : '',
        ]" @click="submitArea"
            class="px-12 py-2.5 bg-titan-primary hover:bg-blue-600 text-white font-bold text-sm rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-95">{{
              $t('确定') }}</button>
        </div>
      </div>
    </my-modal>
  </div>

</template>

<script>
import myModal from "@/components/myModal.vue";
import { mapMutations, mapState } from "vuex";
const echarts = require("echarts");
import NoData from "@/components/noData.vue";
import mySelect from "@/components/mySelect.vue";
import {
  formatGb,
  convertByteSize,
  initTime,
  isMobileBrowser,
  f8,
} from "@/utils/config";
const copy = (text) => {
  const textArea = document.createElement("textArea");
  textArea.value = text;
  textArea.style.width = 10;
  textArea.style.position = "fixed";
  textArea.style.left = "-999px";
  textArea.style.top = "10px";
  textArea.setAttribute("readonly", "readonly");
  document.body.appendChild(textArea);

  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
};
const formatString = (str) => {
  const prefix = str.substring(0, 6); // 前12位
  const suffix = str.substring(str.length - 6); // 后12位
  return prefix + "..." + suffix; // 使用"..."表示中间部分
};
function formatNumber(a) {
  var num = Number(a);
  if (Number.isInteger(num)) {
    return num.toString();
  }
  let result = num.toFixed(8);
  return result.replace(/(\d+)\.(\d*[1-9])0*$/, "$1.$2");
}
function formatNumber2(num, decimalPlaces = 2) {
  const str = num.toString();
  const decimalIndex = str.indexOf(".");
  if (decimalIndex === -1) return num; // 没有小数部分
  return parseFloat(str.slice(0, decimalIndex + decimalPlaces + 1));
  // var num = Number(a);
  // if (Number.isInteger(num)) {
  //   return num.toString();
  // }
  // let result = num.toFixed(2);
  // return result.replace(/(\d+)\.(\d*[1-9])0*$/, "$1.$2");
}
export default {
  data() {
    return {
      f8,
      selectItem: {},
      replacetask: "",
      nodeidtabColor: 1,
      nodetypevaleu: 1,
      nodeidShow: "",
      regionalList: [],
      nodeListLoading1: false,
      NodeinvalidationShow: false, //节点作废弹框
      datevalue: [],
      nodeId: -1,
      dataList: [],
      nodeList1: [],
      curlist: [],
      replacelist: [],
      Replacementservice: false,
      RegionalRestrictions: false,
      formatString: formatString,
      formatNumber: formatNumber,
      formatNumber2: formatNumber2,
      userinfo: {},
      nodeListLoading: false,
      keyLoading: false,
      initTime: initTime,
      networkLoading: false,
      addListTabid: 1,
      nodeID: "",
      nodeList: [],
      codeShow: false,
      bindcode: "",
      rewardInfor: {},
      nodeTypevalue: "ip",
      reasonsforColor: 1,
      loadingBtn: false,
      isReset: false,
      stateType: "1",
      timesOtions: [
        {
          value: "0",
          label: this.$t("按创建时间"),
        },
        {
          value: "1",
          label: this.$t("按最后在线时间"),
        },
      ],
      timesValue: "0",
      StateOtions: [
        {
          value: "1",
          label: this.$t("按节点状态筛选"),
        },
        {
          value: "2",
          label: this.$t("按服务任务筛选"),
        },
      ],
      optionsdata: [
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
      valuedata: "7",
      options: [
        {
          value: "-1",
          label: this.$t("全部状态"),
        },
        {
          value: "1",
          label: this.$t("在线"),
        },
        {
          value: "2",
          label: this.$t("离线"),
        },
      ],
      value: "-1",
      Reviewvalue: "-1",
      tastOptions: [
        {
          value: "-1",
          label: this.$t("全部任务"),
        },
        {
          value: "0",
          label: this.$t("任务P"),
        },
        {
          value: "1",
          label: this.$t("任务QB"),
        },
        {
          value: "2",
          label: this.$t("任务Q"),
        },
        {
          value: "3",
          label: this.$t("任务X"),
        },
        {
          value: "4",
          label: this.$t("任务B"),
        },
        {
          value: "6",
          label: this.$t("任务P2"),
        },
        {
          value: "7",
          label: this.$t("任务T"),
        },
        {
          value: "8",
          label: this.$t("任务F"),
        },
        {
          value: "9",
          label: this.$t("任务I"),
        },
      ],
      taskValue: "-1",
      allStatesoptions: [
        {
          value: "-1",
          label: this.$t("全部状态"),
        },
        {
          value: "0",
          label: this.$t("部署中"),
        },
        {
          value: "1",
          label: this.$t("在线"),
        },
        {
          value: "2",
          label: this.$t("离线"),
        },
      ],
      allStatesvalue: "-1",
      Reviewoptions: [
        {
          value: "-1",
          label: this.$t("全部状态"),
        },
        {
          value: "0",
          label: this.$t("待审核"),
        },
        {
          value: "1",
          label: this.$t("审核中"),
        },
        {
          value: "2",
          label: this.$t("审核完成"),
        },
        {
          value: "3",
          label: this.$t("审核失败"),
        },
      ],
      options1: [
        {
          value: "",
          label: this.$t("默认分组"),
        },
      ],
      value1: "",
      bindKeyInfor: {},
      showbind: false,
      page: {
        current: 1,
        pageSize: 10,
        totalPage: 0,
        total: 0,
      },

      taskMap: {
        0: "P",
        1: "QB",
        2: "Q",
        3: "X",
        4: "B",
        6: "P2",
        7: "T",
        8: "F",
        9: "I",
        "-1": "",
      },
      servicestatusobj: {
        0: {
          text: this.$t("资源审核中"),
          entext: this.$t("资源审核中"),
          color: "#eab308",
          zhTitle: this.$t("正在审核资源中，预计5-20分钟，审核通过后将会自动部署。"),
          enTitle: this.$t("正在审核资源中，预计5-20分钟，审核通过后将会自动部署。"),
        },
        1: {
          text: this.$t("运行中"),
          entext: this.$t("运行中"),
          color: "#22c55e",
          zhTitle: this.$t("节点状态良好，赚取收益中。"),
          enTitle: this.$t("节点状态良好，赚取收益中。"),
        },
        2: {
          text: this.$t("资源审核中"),
          entext: this.$t("资源审核中"),
          color: "#eab308",
          zhTitle: this.$t("正在审核资源中，预计12-24小时，审核通过后将会自动部署。"),
          enTitle: this.$t("正在审核资源中，预计12-24小时，审核通过后将会自动部署。"),
        },
        3: {
          text: this.$t("部署中"),
          entext: this.$t("部署中"),
          color: "#CA8400",
          zhTitle: this.$t("资源符合要求，正在部署服务中，预计24 - 48小时。"),
          enTitle: this.$t("资源符合要求，正在部署服务中，预计24 - 48小时。"),
        },
        4: {
          text: this.$t("部署失败"),
          entext: this.$t("部署失败"),
          color: "#FF0000",
          texttips: this.$t("*NAT不达标"),
          texttipsen: this.$t("*NAT不达标"),
          zhTitle: this.$t("NAT不符合要求，请提升/优化资源。"),
          enTitle: this.$t("NAT不符合要求，请提升/优化资源。"),
        },
        5: {
          text: this.$t("部署失败"),
          entext: this.$t("部署失败"),
          color: "#ef4444",
          texttips: this.$t("*区域未开放"),
          texttipsen: this.$t("*区域未开放"),
          zhTitle: this.$t("资源所在地尚未开放需求，请更换地区参与。"),
          enTitle: this.$t("资源所在地尚未开放需求，请更换地区参与。"),
        },
        6: {
          text: this.$t("离线"),
          entext: this.$t("离线"),
          color: "#ef4444",
          zhTitle: this.$t("资源已经离线，请检查。"),
          enTitle: this.$t("资源已经离线，请检查。"),
        },
        7: {
          text: this.$t("部署失败"),
          entext: this.$t("部署失败"),
          color: "#ef4444",
          texttips: this.$t("*无任务"),
          texttipsen: this.$t("*无任务"),
          zhTitle: this.$t("资源所在地尚未开放需求，请更换地区参与。"),
          enTitle: this.$t("资源所在地尚未开放需求，请更换地区参与。"),
        },
        8: {
          text: this.$t("部署失败"),
          entext: this.$t("部署失败"),
          color: "#ef4444",
          texttips: this.$t("*资源不达标"),
          texttipsen: this.$t("*资源不达标"),
          zhTitle: this.$t("资源不符合要求，请更换设备参与。"),
          enTitle: this.$t("资源不符合要求，请更换设备参与。"),
        },
        9: {
          text: this.$t("部署中"),
          entext: this.$t("部署中"),
          color: "#CA8400",
          zhTitle: this.$t("资源符合要求，正在部署服务中，预计10-30分钟。"),
          enTitle: this.$t("资源符合要求，正在部署服务中，预计10-30分钟。"),
        },
        10: {
          text: this.$t("资源下线"),
          entext: this.$t("资源下线"),
          color: "#999999",
          zhTitle: this.$t("资源长期未达标，且未做出优化调整，系统已自动清退资源。"),
          enTitle: this.$t("资源长期未达标，且未做出优化调整，系统已自动清退资源。"),
        },
        11: {
          text: this.$t("环境准备中"),
          entext: this.$t("环境准备中"),
          color: "#999999",
        },
        12: {
          text: "部署失败",
          entext: "Deployment Failure",
          color: "#ef4444",
          texttips: "*Mutipass安装/运行失败",
        },
      },
    };
  },
  components: {
    myModal,
    NoData,
    mySelect,
  },
  computed: {
    ...mapState(["token", "address"]),
    address() {
      return this.$store.state.address;
    },
    Nodeoptions() {
      const list = [
        {
          value: "node_id",
          label: this.$t("节点ID"),
        },
      ];
      if (this.addListTabid != 2) {
        list.unshift({
          value: "ip",
          label: this.$t("节点IP"),
        });
      }
      if (this.addListTabid == 1) {
        list.push({
          value: "mac",
          label: "MAC",
        });
      }
      return list;
    },
  },
  watch: {
    timesValue() {
      if (this.isReset) return;
      this.handleSearch();
    },
    codeShow(n) {
      if (!n) {
        this.bindcode = "";
      }
    },
    valuedata() {
      this.getlistincomes();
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
    async resetSearch() {
      this.nodeID = "";
      if (
        this.addListTabid == 1 ||
        this.addListTabid == 3 ||
        this.addListTabid == 4
      ) {
        this.nodeTypevalue = "ip";
        this.value = "-1";
        this.taskValue = "-1";
        this.allStatesvalue = "-1";
      } else {
        this.nodeTypevalue = "node_id";
        this.datevalue = [];
      }
      this.isReset = true;
      this.handleSearch();
      await this.$nextTick();
      this.isReset = false;
      // this.page.current = 1;
      // this.nodeIDClick()
    },
    Nodeinvalidationbtn(node_id) {
      this.nodeidShow = node_id;
      this.NodeinvalidationShow = true;
    },
    async changeTask() {
      if (this.replacetask === "") {
        this.Replacementservice = false;
        return;
      }
      this.loadingBtn = true;
      try {
        await this.$http.post("/api/network/user/set_node_business_config", {
          node_id: this.selectItem.node_id,
          business_id: this.replacetask,
        });
        this.$message.success(this.$t("更换服务任务成功"));
        this.Replacementservice = false;
        // this.getnodeList();
      } catch (err) { }
      this.loadingBtn = false;
    },
    ReplacementserviceBtn(row) {
      this.$http
        .get(
          "/api/network/user/list_node_business_config?node_id=" + row.node_id
        )
        .then((res) => {
          this.curlist = res.cur_list || [];
          this.replacelist = res.replace_list || [];
        });
      this.replacetask = "";
      this.Replacementservice = true;
      this.selectItem = row;
    },
    RegionalRestrictionsbtn(row) {
      this.$http
        .get("/api/network/list_business", {
          node_id: row.node_id,
        })
        .then((res) => {
          // res.list ||
          this.regionalList = res.list || [];
        });
      this.selectItem = row;
      this.RegionalRestrictions = true;
    },
    replacetaskClick(n) {
      this.replacetask = n;
    },
    reasonsforClick(n, nodetypevaleu) {
      this.reasonsforColor = n;
      this.nodetypevaleu = nodetypevaleu;
      console.log(this.nodetypevaleu);
    },
    // /api/network/user/list_invalidation_nodes
    listinvalidationnodes() {
      this.nodeListLoading1 = true;
      const nvalidationnodesparmars = {
        page: this.page.current,
        size: this.page.pageSize,
        [this.nodeTypevalue == "ip" ? "ip" : "node_id"]: this.nodeID,
      };
      if (this.datevalue?.length == 2) {
        nvalidationnodesparmars.start =
          this.$dayjs(this.datevalue[0]).format("YYYY-MM-DD") + " 00:00:00";
        nvalidationnodesparmars.end =
          this.$dayjs(this.datevalue[1]).format("YYYY-MM-DD") + " 23:59:59";
      }
      this.$http
        .get(
          "/api/network/user/list_invalidation_nodes",
          nvalidationnodesparmars
        )
        .then((res) => {
          this.nodeListLoading1 = false;
          this.nodeList1 = (res.list || []).map((item) => {
            item.isEdit = false;
            item.editName = "";
            return item;
          });
          this.page.total = res.total;
        })
        .catch((err) => {
          this.nodeListLoading1 = false;
        });
    },
    setnodeinvalidationClick() {
      this.loadingBtn = true;
      this.$http
        .post("/api/network/user/node_invalidation", {
          node_id: this.nodeidShow,
          invalidation_type: this.nodetypevaleu,
          remark: "",
        })
        .then((res) => {
          this.$message.success(this.$t("节点作废成功"));
          this.NodeinvalidationShow = false;
          this.getnodeList();
          // this.listinvalidationnodes();
        })
        .finally(() => {
          this.loadingBtn = false;
        });
    },
    addListTab(n) {
      this.addListTabid = n;
      this.nodeID = "";
      this.handleSearch();
      if (this.addListTabid == 2) {
        // this.listinvalidationnodes();
        this.nodeTypevalue = "node_id";
      } else if (n == 3 || n == 4) {
        this.stateType = "1";
        this.nodeTypevalue = "ip";
      }
    },
    handleSearch() {
      this.page.current = 1;
      if (this.addListTabid != 2) {
        this.getnodeList();
      } else {
        this.listinvalidationnodes();
      }
    },
    async submitArea() {
      this.loadingBtn = true;
      try {
        await this.$http.post("/api/network/user/node_schedule", {
          node_id: this.selectItem.node_id,
          list: this.regionalList.map((item) => {
            return {
              business_id: item.business_id,
              client_id: item.client_id,
              is_trans_prov: item.is_trans_prov,
            };
          }),
        });
        this.RegionalRestrictions = false;
        this.$message.success(
          this.$t("跨省调度申请已提交，配置将在审核通过后生效")
        );
      } catch { }
      this.loadingBtn = false;
    },
    checkuserbind() {
      this.$http.get("/api/invite/check-user-bind").then((res) => {
        this.showbind = res.can_bind;
        console.log(this.can_bind);
      });
    },
    getuserreward() {
      this.$http.get("/api/income-calc/user-reward").then((res) => {
        this.rewardInfor = res || {};
      });
    },

    bindCodeClick() {
      if (!this.bindcode) return this.$message.error(this.$t("请输入邀请码"));
      this.$http
        .put("/api/invite/bind-code", {
          invite_code: this.bindcode,
        })
        .then((res) => {
          this.$message.success(this.$t("绑定成功"));
          this.codeShow = false;
          this.checkuserbind();
        });
    },
    nodeIdClick(n) {
      this.nodeId = n;
      this.page.current = 1;
      this.handleSearch();
    },
    handleCurrentChange(val) {
      this.page.current = val;
      if (this.addListTabid != 2) {
        this.getnodeList();
      } else {
        this.listinvalidationnodes();
      }
    },
    handleSizeChange(val) {
      this.page.pageSize = val;
      if (this.addListTabid != 2) {
        this.getnodeList();
      } else {
        this.listinvalidationnodes();
      }
    },
    copyKey(key) {
      copy(key);
      this.$message.success(this.$t("复制成功"));
    },
    getuserinfo() {
      this.$http.get("/api/network/user/user_info").then((res) => {
        this.userinfo = res || {};
      });
    },
    getlistincomes() {
      this.$http
        .get("/api/network/user/list_incomes?day=" + this.valuedata)
        .then((res) => {
          this.initStorechart(res.list || []);
          this.dataList = res.list || [];
        });
    },
    getKeyClick() {
      // this.keyLoading = true;
      this.$http
        .get("/api/network/user/bind_key")
        .then((res) => {
          // this.keyLoading = false;
          this.bindKeyInfor = res || {};
        })
        .catch((err) => {
          // this.keyLoading = false;
        });
    },
    viewdetail(node_id) {
      window.open("/Status?text=" + node_id);
    },
    initStorechart(list) {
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
              const color = item.seriesIndex === 0 ? '#22c55e' : '#007aff';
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
          data: [
            {
              name: this.$t("单台收益 (FIL)"),
              textStyle: {
                color: "#94a3b8",
                fontSize: "14",
              },
            },
            {
              name: this.$t("总收益 (FIL)"),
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
          bottom: isMobileBrowser() ? "15%" : "10%",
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
                return value + " FIL";
              },
            },
          },
        ],
        series: [
          {
            name: this.$t("单台收益 (FIL)"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.average_income.toFixed(2)),
            itemStyle: {
              color: "#22c55e",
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
            name: this.$t("总收益 (FIL)"),
            type: "line",
            smooth: true,
            symbol: "none",
            data: list.map((item) => item.income.toFixed(2)),
            itemStyle: {
              color: "#007aff",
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
    nodeidtab(n) {
      this.nodeidtabColor = n;
      if (n == 3) {
        this.getnodeList();
      }
      if (n == 1) {
        this.getuserinfo();
        // this.getuserreward();
        this.$nextTick(() => {
          this.initStorechart(this.dataList);
        });
      }
    },
    editNodeName(item, index, type) {
      this.nodeList = this.nodeList.map((item) => {
        item.isEdit = false;

        return item;
      });
      item.editName = item.node_name;
      item.isEdit = true;
      this.$nextTick(() => {
        document.activeElement?.blur();
        document.querySelector("." + type + item.node_id).focus();
      });
    },
    blurNodeName(item) {
      this.$http
        .post("/api/network/user/rename_node", {
          node_id: item.node_id,
          node_name: item.editName,
        })
        .then((res) => {
          this.$message.success(this.$t("修改成功"));
        });
      item.node_name = item.editName;
      item.isEdit = false;
    },
    nodeIDClick() {
      this.page.current = 1;
      if (this.addListTabid != 2) {
        this.getnodeList();
      } else {
        this.listinvalidationnodes();
      }
      //  if(!this.nodeID) return this.$message.error (this.$t('请输入节点ID'));
    },
    clickOut(item) {
      // item.showMenu = false
      this.nodeList = this.nodeList.map((item) => {
        item.showMenu = false;
        return item;
      });
    },
    getnodeList() {
      this.nodeListLoading = true;
      const data = {
        page: this.page.current,
        size: this.page.pageSize,
        // status: this.value,
        // business_id: this.taskValue,
        order_by: this.timesValue,
        // business_status: this.allStatesvalue,
        // node_id: this.nodeID,
        [this.nodeTypevalue]: this.nodeID,
      };
      if (this.stateType == 1) {
        data.status = this.value;
      } else {
        data.business_status = this.allStatesvalue;
        data.business_id = this.taskValue;
      }
      let url = "/api/network/user/list_nodes";
      if (this.addListTabid == 3 || this.addListTabid == 4) {
        url = "/api/network/user/list_nodes_by_business";
        data.default_business = this.addListTabid == 3 ? true : false;
      }
      this.$http
        .get(url, data)
        .then((res) => {
          this.nodeListLoading = false;
          this.nodeList = (res.list || []).map((item) => {
            item.isEdit = false;
            item.editName = "";
            item.showMenu = false;
            return item;
          });
          this.page.total = res.total;
        })
        .catch((err) => {
          this.nodeListLoading = false;
        });
    },
  },
  async mounted() {
    if (this.$route.query.type) {
      this.nodeidtab(this.$route.query.type);
    }
    this.getuserinfo();
    this.getlistincomes();
    this.getKeyClick();
    document.body.addEventListener('click', this.clickOut);
  },
  beforeDestroy() {
    document.body.removeEventListener('click', this.clickOut);
  }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="less">
@media (max-width: 768px) {}

.scrollbar-thumb-height {
  ::-webkit-scrollbar {
    height: 10px !important;
    z-index: 9999999;
  }
}

.disabled {
  opacity: 0.5;
  pointer-events: none;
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

<style scoped lang="less"></style>
