<template>
  <div class="mod-zoo__report__vdcard">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">

      <el-form-item>
        <el-select v-model="state.dataForm.cardNo" placeholder="自营卡" clearable>
          <el-option v-for="item in cardList" :key="item.id" :value="item.accountNo" :label="`${item.accountUser}-${item.accountNo}`"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-date-picker v-model="state.dataForm.createDate" type="date" placeholder="日期" value-format="YYYY-MM-DD" />
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column prop="createDate" label="日期" header-align="center" align="center">
        <template v-slot="scope">
          {{ store.df(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column prop="cardNo" label="卡账号" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="cardUser" label="卡户名" header-align="center" align="center" show-overflow-tooltip></el-table-column>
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
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import { useAppStore } from "@/store";
const store = useAppStore();

import baseService from "@/service/baseService";
import { ElMessage } from "element-plus";
import { onMounted } from "vue";

const view = reactive({
  getDataListURL: "/sys/zoo/org/vdcard/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/vdcard/export",
  deleteURL: "/sys/zoo/org/vdcard",
  deleteIsBatch: true,
  dataForm: {
    cardNo: "",
    createDate:"",
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

// 自营卡列表
const cardList = ref<any[]>([]);
const getCardList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/cardList");
  cardList.value = res.data;
};

onMounted(() => {
  getCardList();
});
</script>
