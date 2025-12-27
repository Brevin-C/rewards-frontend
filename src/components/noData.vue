
<script>
export default {
  data() {
    return {};
  },
  mounted() {},
  methods: {},
};
</script>
<template>
  <div class="no-data">
    <div>
      <img class="img" src="../assets/test4-img/null.png" />
      <div class="title">{{ $t("暂无数据") }}</div>
    </div>
  </div>
</template>

<style scoped lang="less">
.no-data {
  // padding: 40px;
  font-weight: 400;
  font-size: 14px;
  color: #414447;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  background: none;
  .title {
    font-weight: 400;
    font-size: 14px;
    color: #414447;
    line-height: 20px;
    text-align: center;
    margin-top: 8px;
  }
  .img {
    width: 80px;
    height: 80px;
  }
}
@media (max-width: 768px) {
  .no-data {
    height: 200px !important;
  }
}
</style>
