<template>
  <div class="mod-sys__zwithdraw">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.id" placeholder="ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.orderId" placeholder="商户单号" clearable></el-input>
      </el-form-item>

      <!-- 银行流水ID -->
      <el-form-item>
        <el-input v-model="state.dataForm.logId" placeholder="银行流水ID" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.channelOrder" placeholder="渠道单号" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.merchantId" placeholder="商户" clearable>
          <el-option v-for="item in merchantList" :key="item.id" :value="item.id" :label="item.username"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.channelId" placeholder="渠道" clearable>
          <el-option v-for="item in channelList" :key="item.id" :value="item.id" :label="item.channelLabel"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.handleMode" dict-type="handle_mode" placeholder="处理模式" clearable>
          <el-option label="渠道" value="channel"></el-option>
          <el-option v-if="store.state.user.processMode == 'agent'" label="代理跑分" value="agent"></el-option>
          <el-option v-if="store.state.user.processMode == 'ant'" label="码农跑分" value="ant"></el-option>
          <el-option v-if="store.state.user.processMode == 'card'" label="自营卡" value="card"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.upi" placeholder="UPI" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>

      <!-- 自营卡模式下 -->
      <el-form-item v-if="store.state.user.processMode == 'card'">
        <el-select v-model="state.dataForm.cardId" placeholder="自营卡" clearable>
          <el-option v-for="item in cardList" :key="item.id" :value="item.id" :label="`${item.accountUser}-${item.accountNo}`"></el-option>
        </el-select>
      </el-form-item>

      <!-- 码农跑分模式下 -->
      <el-form-item v-if="store.state.user.processMode == 'ant'">
        <el-input v-model="state.dataForm.antId" placeholder="码农ID" clearable></el-input>
      </el-form-item>

      <!-- 代理跑分模式下 -->
      <el-form-item v-if="store.state.user.processMode == 'agent'">
        <el-select v-model="state.dataForm.agentId" placeholder="代理id" clearable>
          <el-option v-for="item in agentList" :key="item.id" :value="item.id" :label="item.username"></el-option>
        </el-select>
      </el-form-item>

      <!-- 代理跑分模式下 -->
      <el-form-item v-if="store.state.user.processMode == 'agent'">
        <el-input v-model="state.dataForm.userId" placeholder="卡主ID" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>

      <el-form-item>
        <el-date-picker v-model="state.daterange" type="datetimerange" value-format="YYYY-MM-DD HH:mm:ss" :range-separator="$t('datePicker.range')" :start-placeholder="$t('datePicker.start')" :end-placeholder="$t('datePicker.end')"> </el-date-picker>
      </el-form-item>

      <!-- <el-form-item>
        <el-button v-if="state.hasPermission('sys:zwithdraw:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zwithdraw:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item> -->
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="orderId" label="商户单号" header-align="center" align="center" width="130" show-overflow-tooltip></el-table-column>
      <el-table-column prop="merchantName" label="商户名" header-align="center" align="center" width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="amount" label="订单金额" header-align="center" align="center" width="100"></el-table-column>

      <el-table-column prop="processStatus" label="处理状态" header-align="center" align="center" width="90">
        <template v-slot="scope">
          <el-tag v-if="scope.row.processStatus == 0" type="info">新建</el-tag>
          <el-tag v-if="scope.row.processStatus == 1" type="warning">处理中</el-tag>
          <el-tag v-if="scope.row.processStatus == 2" type="success">成功</el-tag>
          <el-tag v-if="scope.row.processStatus == 3" type="danger">失败</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="notifyStatus" label="通知状态" header-align="center" align="center" width="90">
        <template v-slot="scope">
          <el-tag v-if="scope.row.notifyStatus == 0" type="info">未通知</el-tag>
          <el-tag v-if="scope.row.notifyStatus == 1" type="success">成功</el-tag>
          <el-tag v-if="scope.row.notifyStatus == 2" type="danger">失败</el-tag>
        </template>
      </el-table-column>
      <!-- <el-table-column prop="merchantFee" label="提现手续费" header-align="center" align="center"></el-table-column>
      <el-table-column prop="cost" label="提现成本" header-align="center" align="center"></el-table-column> -->
      <!-- <el-table-column prop="ip" label="提现IP" header-align="center" align="center"></el-table-column> -->
      <el-table-column prop="memo" label="备注" header-align="center" align="center" width="140" show-overflow-tooltip></el-table-column>

      <el-table-column prop="accountUser" label="付款详情" header-align="center" align="center" width="220" show-overflow-tooltip>
        <template v-slot="scope">
          {{ scope.row.accountIfsc + " <> " + scope.row.accountUser + " <> " + scope.row.accountNo }}
        </template>
      </el-table-column>

      <el-table-column prop="notifyCount" label="通知次数" header-align="center" align="center" width="90"></el-table-column>
      <el-table-column prop="notifyTime" label="通知时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.notifyTime) }}
        </template>
      </el-table-column>

      <!-- 模式信息 -->
      <el-table-column prop="handleMode" label="处理模式" header-align="center" align="center" width="140" show-overflow-tooltip>
        <template v-slot="scope">
          {{ handleModeInfo(scope.row) }}
        </template>
      </el-table-column>
      <!-- <el-table-column prop="channelLabel" label="渠道" header-align="center" align="center" width="90" show-overflow-tooltip></el-table-column> -->
      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="upi" label="UPI" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>

      <!-- 代理|码农跑分 -->
      <el-table-column v-if="['agent', 'ant'].includes(store.state.user.processMode)" prop="claimed" label="抢充" header-align="center" align="center" width="90"> </el-table-column>

      <!-- 代理跑分 -->
      <el-table-column v-if="store.state.user.processMode == 'agent'" prop="agentName" label="代理" header-align="center" align="center"> </el-table-column>

      <el-table-column prop="creatDate" label="创建时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { reactive, ref, toRefs, onMounted, watch, h } from "vue";

import baseService from "@/service/baseService";

import { useAppStore } from "@/store";
const store = useAppStore();

import { useI18n } from "vue-i18n";
const { t } = useI18n();

const view = reactive({
  getDataListURL: "/sys/zoo/org/withdrawhis/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/withdrawhis/export",
  deleteURL: "/sys/zoo/org/withdrawhis",
  deleteIsBatch: true,
  dataForm: {
    id: "",
    handleMode: "",
    processStatus: "",
    notifyStatus: "",
    merchantId: "",
    orderId: "",
    logId: "",
    channelId: "",
    channelOrder: "",
    cardId: "",
    antId: "",
    agentId: "",
    userId: "",
    utr: "",
    upi: "",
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

// 商户列表
const merchantList = ref<any[]>([]);
const getMerchantList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdrawhis/merchantList");
  merchantList.value = res.data;
};

// 代理列表 |代理跑分模式下才有
const agentList = ref<any[]>([]);
const getAgentList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdrawhis/agentList");
  agentList.value = res.data;
};

// 渠道列表
const channelList = ref<any[]>([]);
const getChannelList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdrawhis/channelList");
  channelList.value = res.data;
};

// 自营卡列表
const cardList = ref<any[]>([]);
const getCardList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdrawhis/cardList");
  cardList.value = res.data;
};

//
const handleModeInfo = (row: any) => {
  if (row.processStatus == 0) {
    return "待定";
  }

  if (row.processStatus == 3) {
    return "";
  }

  let label = state.getDictLabel("handle_mode", row.handleMode);
  let info = "";
  if (row.handleMode === "ant") {
    info = row.antName || "";
  } else if (row.handleMode == "agent") {
    let agentName = row.agentName || "";
    let userName = row.username || "";
    info = agentName + "/" + userName;
  } else if (row.handleMode === "card") {
    let cardUser = row.cardUser || "";
    let cardNo = row.cardNo || "";
    info = cardUser + "-" + cardNo;
  } else if (row.handleMode === "channel") {
    info = row.channelLabel || "";
  }
  return label + "/" + info;
};

onMounted(() => {
  getChannelList();
  getMerchantList();
  if (store.state.user.processMode == "agent") {
    getAgentList();
  }
  if (store.state.user.processMode == "card") {
    getCardList();
  }
});
</script>
