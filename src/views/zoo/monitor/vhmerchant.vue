<template>
  <div class="mod-sys__vhmerchant">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">

      <el-form-item>
        <el-select v-model="state.dataForm.merchantName" placeholder="商户" clearable>
          <el-option v-for="item in merchantList" :key="item.id" :value="item.username" :label="item.username"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>


    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column prop="createDate" label="日期" header-align="center" align="center">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>
      <!-- <el-table-column prop="deptName" label="机构名称" header-align="center" align="center" show-overflow-tooltip></el-table-column> -->
      <el-table-column prop="merchantName" label="商户名称" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="successAmount" label="成功金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="success" label="成功笔数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="fail" label="失败笔数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="successRate" label="成功率" header-align="center" align="center"></el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch, onMounted } from "vue";
import { useAppStore } from "@/store";
const store = useAppStore()
import baseService from "@/service/baseService";


const view = reactive({
  getDataListURL: "/sys/zoo/org/vhmerchant/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/vhmerchant/export",
  deleteURL: "/sys/zoo/org/vhmerchant",
  deleteIsBatch: true,
  dataForm: {
    merchantName: "",
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

// 商户列表
const merchantList = ref<any[]>([]);
const getMerchantList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/merchantList");
  merchantList.value = res.data;
};

onMounted(() => {
  getMerchantList()
})


</script>
