<template>
  <div class="mod-sys__vddeptcharge">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-date-picker v-model="state.dataForm.createDate" type="date" placeholder="日期" value-format="YYYY-MM-DD"/>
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
          {{ store.df(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column prop="deptName" label="机构名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="successAmount" label="成功金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="merchantFee" label="手续费" header-align="center" align="center"></el-table-column>
      <el-table-column prop="success" label="成功笔数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="fail" label="失败笔数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="successRate" label="成功率" header-align="center" align="center"></el-table-column>
      <el-table-column prop="channelCost" label="渠道成功" header-align="center" align="center"></el-table-column>

    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import { useAppStore } from "@/store";
const store = useAppStore()

const view = reactive({
  getDataListURL: "/sys/zoo/org/vddeptcharge/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/vddeptcharge/export",
  deleteURL: "/sys/zoo/org/vddeptcharge",
  deleteIsBatch: true,
  dataForm: {
    createDate: "",
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });


</script>
