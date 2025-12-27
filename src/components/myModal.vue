<template>
  <div class="modal-bg" v-if="show">
    <div class="modal-content">
      <div class="content" :style="{width: width, maxWidth: maxWidth}">
        <div class="close" v-if="showClose" @click="close">
          <img src="@/assets/test4-img/close-img.png">
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    showClose: {
      default: true
    },
    show: {
      default: false
    },
    width: {
      default: '90%',
      type: String
    },
    maxWidth: {
      default: '500px',
      type: String
    }
  },
  watch: {
    show(n) {
      if (!n) {
        document.body.classList.remove("ov");
      } else {
        document.body.classList.add("ov");
      }
    },
  },
  data() {
    return {}
  },
  methods: {
    close() {
      this.$emit('update:show', false);
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="less">
  .modal-bg{
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    top: 0;
    // background: rgba(0, 0, 0, 0.8);
    background: rgba(14,16,15,0.5);
    // filter: blur(10px);
    backdrop-filter: blur(13px);
    z-index: 1000;
    overflow-y: auto;
    .modal-content{
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px 0px;
      min-height: 100%;
      .content{
        vertical-align: middle;
        position: relative;
       background: #1A1B1C;
       box-shadow: 2px 4px 10px 0px rgba(10,12,0,0.5);
       border-radius: 16px;
        .close{
          cursor: pointer;
          position: absolute;
          color:#fff;
          right: 26px;
          top: 24px;
          >img{
            width:24px;
            height:24px;
          }
        }
      }
    }
  }
  @media (max-width: 1240px){
    .modal-bg .modal-content .content{
      //  max-width: 850px !important;
    }
  }
  @media (max-width: 768px){
    .modal-bg .modal-content .content .close{
      right:10px !important;
      top:10px !important; 
    }
  }
</style>
