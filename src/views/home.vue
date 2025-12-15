<template>
  <!-- <div class="mod-home">
    <h3>{{ $t("home.desc.title") }}</h3>
    <ul>
      <li v-for="item in list" :key="item" v-html="item"></li>
    </ul>
  </div> -->

  <HomeAgent v-if="store.state.user.userType === 'agent'">代理首页</HomeAgent>
  <HomeOrg v-else-if="store.state.user.userType === 'operation'">机构首页</HomeOrg>
  <HomeMerchant v-else-if="store.state.user.userType === 'merchant'">商户首页</HomeMerchant>
</template>

<style lang="less">
// .mod-home {
//   table {
//     width: 100%;
//     border: 1px solid #ebeef5;
//     border-collapse: collapse;
//     th,
//     td {
//       padding: 12px 10px;
//       border: 1px solid #ebeef5;
//     }
//     th {
//       width: 30%;
//     }
//   }
// }
</style>

<script lang="ts" setup>
import { defineComponent, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useAppStore } from "../store";
import HomeAgent from "./home-agent.vue"
import HomeOrg from "./home-org.vue"
import HomeMerchant from "./home-merchant.vue"
const store = useAppStore();
</script>
