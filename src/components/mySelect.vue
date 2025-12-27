<template>
  <div class="relative"><button v-clickoutside="outside" @click="show = !show"
      :class="show ? 'border-titan-primary text-titan-primary' : 'hover:text-white'"
      class="w-full flex items-center justify-between bg-[#0B0C10] border border-titan-border rounded-lg px-4 py-2 text-sm text-titan-muted hover:border-titan-primary/30 transition-colors "><span>{{
        text || pl }}</span><svg :class="show ? 'rotate-180' : ''" xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down w-4 h-4 transition-transform"
        aria-hidden="true">
        <path d="m6 9 6 6 6-6"></path>
      </svg></button>
    <div v-if="show"
      class="absolute top-full left-0 mt-2 w-full bg-[#1F2229] border border-titan-border rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
      <div :key="item.value" v-for="item in options" @click="select(item)"
        class="px-4 py-2 text-sm text-titan-muted hover:bg-titan-primary/10 hover:text-titan-primary cursor-pointer transition-colors">
        {{ item.label }}</div>

    </div>
  </div>
</template>
<script>
export default {
  name: "mySelect",
  data() {
    return {
      show: false
    }
  },
  props: {
    placeholder: {
      type: String,
      default: ""
    },
    value: {
      type: String,
      default: ""
    },
    options: {
      type: Array,
      default: []
    }
  },
  computed: {
    pl() {
      return this.placeholder || this.$t('请选择')
    },
    text() {
      const item = this.options.find(item => item.value === this.value)
      return item ? item.label : ""
    }
  },
  methods: {
    outside() {
      this.show = false
    },
    select(item) {
      this.show = false;
      this.$emit("input", item.value)
    }
  },
}
</script>