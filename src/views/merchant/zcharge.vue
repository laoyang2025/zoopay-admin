<template>
  <div class="mod-sys__zcharge">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <!-- <el-form-item>
        <el-input v-model="state.dataForm.upi" placeholder="UPI" clearable></el-input>
      </el-form-item> -->
      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.id" placeholder="ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.orderId" placeholder="商户单号" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <ren-select v-model="state.dataForm.processStatus" dict-type="charge_process_status" placeholder="交易状态" clearable></ren-select>
      </el-form-item>
      <el-form-item>
        <ren-select v-model="state.dataForm.notifyStatus" dict-type="notify_status" placeholder="通知状态" clearable></ren-select>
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
        <el-button v-if="state.hasPermission('sys:zcharge:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zcharge:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="merchantId" label="商户ID" header-align="center" align="center" width="180"></el-table-column>
      <!-- <el-table-column prop="merchantRate" label="收款扣率" header-align="center" align="center"></el-table-column> -->
      <el-table-column prop="orderId" label="商户单号" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="amount" label="充值金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="realAmount" label="实际金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="merchantFee" label="手续费" header-align="center" align="center"></el-table-column>
      <el-table-column prop="payCode" label="支付代码" header-align="center" align="center" width="100"></el-table-column>
      <!-- <el-table-column prop="ip" label="充值IP" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column> -->
      <el-table-column prop="upi" label="UPI" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="tn" label="TN" header-align="center" align="center"></el-table-column>
      <el-table-column prop="processStatus" label="状态" header-align="center" align="center" width="100">
        <template v-slot="scope">
          <el-tag v-if="scope.row.processStatus == 0" type="info">新建</el-tag>
          <el-tag v-if="scope.row.processStatus == 1" type="warning">处理中</el-tag>
          <el-tag v-if="scope.row.processStatus == 2" type="success">成功</el-tag>
          <el-tag v-if="scope.row.processStatus == 3" type="danger">超时</el-tag>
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
      <el-table-column prop="notifyTime" label="通知时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.notifyTime) }}
        </template>
      </el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zcharge:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zcharge:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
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
  getDataListURL: "/sys/zoo/merchant/charge/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/merchant/charge/export",
  deleteURL: "/sys/zoo/merchant/charge",
  deleteIsBatch: true,

  daterange: null,
  dataForm: {
    upi: "",
    utr: "",
    id: "",
    orderId: "",
    processStatus: "",
    notifyStatus: "",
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
