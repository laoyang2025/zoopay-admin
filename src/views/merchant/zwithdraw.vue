<template>
  <div class="mod-sys__zwithdraw">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.id" placeholder="ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.orderId" placeholder="商户单号" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.processStatus" placeholder="处理状态" clearable>
          <el-option label="新建" :value="0"></el-option>
          <el-option label="已分配" :value="1"></el-option>
          <el-option label="成功" :value="2"></el-option>
          <el-option label="失败" :value="3"></el-option>
        </el-select>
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
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zwithdraw:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zwithdraw:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="orderId" label="商户单号" header-align="center" align="center" width="180" show-overflow-tooltip></el-table-column>
      <el-table-column prop="amount" label="订单金额" header-align="center" align="center"></el-table-column>

      <el-table-column prop="merchantFee" label="手续费" header-align="center" align="center" width="100"></el-table-column>
      <el-table-column prop="accountUser" label="账户名" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="accountNo" label="账号" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="processStatus" label="处理状态" header-align="center" align="center" width="100">
        <template v-slot="scope">
          <el-tag v-if="scope.row.processStatus == 0" type="info">新建</el-tag>
          <el-tag v-if="scope.row.processStatus == 1" type="warning">处理中</el-tag>
          <el-tag v-if="scope.row.processStatus == 2" type="success">成功</el-tag>
          <el-tag v-if="scope.row.processStatus == 3" type="danger">失败</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="notifyStatus" label="通知状态" header-align="center" align="center" width="100">
        <template v-slot="scope">
          <el-tag v-if="scope.row.notifyStatus == 0" type="info">未通知</el-tag>
          <el-tag v-if="scope.row.notifyStatus == 1" type="success">成功</el-tag>
          <el-tag v-if="scope.row.notifyStatus == 2" type="danger">失败</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="notifyCount" label="通知次数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="notifyTime" label="通知时间" header-align="center" align="center" width="180">
        <template v-slot="scope">
          {{ store.tf(scope.row.notifyTime) }}
        </template>
      </el-table-column>

      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="upi" label="UPI" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="180">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>

      <!-- <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zwithdraw:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zwithdraw:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
      </el-table-column> -->

    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <!-- <add-or-update :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add-or-update> -->
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import { useAppStore } from "@/store";
const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/merchant/withdraw/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/merchant/withdraw/export",
  deleteURL: "/sys/zoo/merchant/withdraw",
  deleteIsBatch: true,
  daterange: null,
  dataForm: {
    id: "",
    merchantName: "",
    orderId: "",
    logId: "",
    channelId: "",
    channelOrder: "",
    cardUser: "",
    antId: "",
    agentId: "",
    userId: "",
    processStatus: "",
    startDate: null as number | null,
    endDate: null as number | null
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

const addKey = ref(0);
const addOrUpdateRef = ref();
const addOrUpdateHandle = (id?: number) => {
  addKey.value++;
  nextTick(() => {
    addOrUpdateRef.value.init(id);
  });
};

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
</script>
