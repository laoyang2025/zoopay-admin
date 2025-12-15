<template>
  <div class="mod-sys__zlog">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.factId" placeholder="事实ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <ren-select v-model="state.dataForm.factType" dict-type="fact_type_merchant" placeholder="事实类型" clearable></ren-select>
      </el-form-item>

      <el-form-item>
        <el-date-picker v-model="state.daterange" type="datetimerange" value-format="YYYY-MM-DD HH:mm:ss" :range-separator="$t('datePicker.range')" :start-placeholder="$t('datePicker.start')" :end-placeholder="$t('datePicker.end')"> </el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column prop="factId" label="事实ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="factType" label="事实类型" header-align="center" align="center" width="150">
        <template v-slot="scope">
          {{ state.getDictLabel("fact_type", scope.row.factType) }}
        </template>
      </el-table-column>
      <el-table-column prop="oldBalance" label="旧余额" header-align="center" align="center" width="120"></el-table-column>
      <el-table-column prop="factAmount" label="事实金额" header-align="center" align="center" width="120"></el-table-column>
      <el-table-column prop="newBalance" label="新余额" header-align="center" align="center" width="120"></el-table-column>
      <el-table-column prop="factAmount" label="出入金" header-align="center" align="center" width="120">
        <template v-slot="scope">
          <el-tag v-if="scope.row.factAmount >= 0" type="success">入金</el-tag>
          <el-tag v-if="scope.row.factAmount < 0" type="danger">出金</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="180">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column prop="factMemo" label="事实说明" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="mutation" label="版本变化" header-align="center" align="center" width="120"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">

        <!-- <template v-slot="scope">
          <el-button v-if="state.hasPermission('merchant:zlog:info')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template> -->

      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import { useAppStore } from "@/store";
const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/merchant/log/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/merchant/log/export",
  deleteURL: "/sys/zoo/merchant/log",
  deleteIsBatch: true,
  dataForm: {
    ownerId: "",
    factId: "",
    factType: "",
    startDate: null as number | null,
    endDate: null as number | null
  },
  daterange: null,
});


const state = reactive({ ...useView(view), ...toRefs(view) });

watch(
  () => state.daterange,
  (val: number[] | null) => {
    if (val === null) {
      state.dataForm.startDate = null;
      state.dataForm.endDate = null;
    } else {
      state.dataForm.startDate = val[0];
      state.dataForm.endDate = val[1];
    }
  }
);


const addKey = ref(0);
const addOrUpdateRef = ref();
const addOrUpdateHandle = (id?: number) => {
  addKey.value++;
  nextTick(() => {
    addOrUpdateRef.value.init(id);
  });
};
</script>
