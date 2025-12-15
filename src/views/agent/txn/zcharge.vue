<template>
  <div class="mod-agent__txn__zcharge">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.id" placeholder="ID" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.upi" placeholder="UPI" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <ren-select v-model="state.dataForm.processStatus" dict-type="charge_process_status" placeholder="交易状态" clearable></ren-select>
      </el-form-item>

      <el-form-item>
        <el-date-picker v-model="state.daterange" type="datetimerange" value-format="YYYY-MM-DD HH:mm:ss" :range-separator="$t('datePicker.range')" :start-placeholder="$t('datePicker.start')" :end-placeholder="$t('datePicker.end')"> </el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>

    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="amount" label="充值额" header-align="center" align="center" width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="processStatus" label="状态" header-align="center" align="center">
        <template v-slot="scope">
          <el-tag v-if="scope.row.processStatus == 0" type="info">新建</el-tag>
          <el-tag v-if="scope.row.processStatus == 1" type="warning">处理中</el-tag>
          <el-tag v-if="scope.row.processStatus == 2" type="success">成功</el-tag>
          <el-tag v-if="scope.row.processStatus == 3" type="danger">超时</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="upi" label="UPI" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="tn" label="TN" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="username" label="卡主" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="notifyTime" label="通知时间" header-align="center" align="center" width="180">
        <template v-slot="scope">
          {{ store.tf(scope.row.notifyTime) }}
        </template>
      </el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="180">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>

      <!-- 操作列 -->
      <!--
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="{ row: { processStatus, id, notifyStatus } }">
          <el-button v-if="state.hasPermission('sys:zcharge:update') && [1, 3].includes(processStatus)" type="primary" link @click="manualProcessHandle(id)">处理</el-button>
          <el-button v-if="state.hasPermission('sys:zcharge:update') && [2].includes(processStatus) && notifyStatus != 1" type="primary" link @click="manualNotify(id)">通知</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, onMounted, watch } from "vue";
import baseService from "@/service/baseService";
import { ElMessage } from "element-plus";

import { useAppStore } from "@/store";
const store = useAppStore();

import { useI18n } from "vue-i18n";
const { t } = useI18n();

const view = reactive({
  getDataListURL: "/sys/zoo/org/charge/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/charge/export",
  deleteURL: "/sys/zoo/org/charge",
  deleteIsBatch: true,
  dataForm: {
    id: "",
    orderId: "",
    merchantId: "",
    upi: "",
    utr: "",
    handleMode: "",
    processStatus: "",
    notifyStatus: "",
    channelId: "",
    agentId: "",
    cardId: "",
    startDate: null as number | null,
    endDate: null as number | null
  },
  daterange: null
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


// 加载用户列表
const userList = ref<any[]>([]);
const getUserList = async () => {
  let res = await baseService.get("/sys/zoo/agent/usercard/userList");
  userList.value = res.data;
}


onMounted(() => {
  getUserList()
});
</script>
