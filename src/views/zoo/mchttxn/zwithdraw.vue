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

      <!-- public static final int WITHDRAW_STATUS_NEW = 0;
   public static final int WITHDRAW_STATUS_ASSIGNED = 1;
    public static final int WITHDRAW_STATUS_SUCCESS = 2;
    public static final int WITHDRAW_STATUS_FAIL = 3; -->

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
        <el-button type="danger" @click="batchHandle(state.dataListSelections)">批处理</el-button>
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
      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>

      <!-- 模式信息 -->
      <el-table-column prop="handleMode" label="处理模式" header-align="center" align="center" width="140" show-overflow-tooltip>
        <template v-slot="scope">
          {{ handleModeInfo(scope.row) }}
        </template>
      </el-table-column>
      <el-table-column prop="channelOrder" label="渠道单号" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>

      <el-table-column prop="notifyCount" label="通知次数" header-align="center" align="center" width="90"></el-table-column>
      <el-table-column prop="notifyTime" label="通知时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.notifyTime) }}
        </template>
      </el-table-column>

      <!-- <el-table-column prop="channelLabel" label="渠道" header-align="center" align="center" width="90" show-overflow-tooltip></el-table-column> -->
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
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="220">
        <template v-slot="{ row: { handleMode, processStatus, id, notifyStatus } }">
          <el-button v-if="state.hasPermission('sys:zwithdraw:update') && processStatus == 0 && store.state.user.processMode != 'ant'" type="primary" link @click="withdrawAssignHandle(id)">分配</el-button>
          <el-button v-if="state.hasPermission('sys:zwithdraw:update') && [0, 1].includes(processStatus) && ['card', 'channel'].includes(store.state.user.processMode)" type="primary" link @click="withdrawReject(id, processStatus, handleMode)">拒绝</el-button>
          <el-button v-if="state.hasPermission('sys:zwithdraw:update') && processStatus == 1 && ['card', 'channel'].includes(store.state.user.processMode)" type="primary" link @click="withdrawSuccessHandle(id)">成功</el-button>
          <el-button v-if="state.hasPermission('sys:zwithdraw:update') && processStatus == 1" type="primary" link @click="withdrawAssignHandle(id)">重分配</el-button>
          <el-button v-if="state.hasPermission('sys:zcharge:update') && [2, 3].includes(processStatus) && [0, 2].includes(notifyStatus)" type="primary" link @click="manualNotify(id)">通知</el-button>
          <el-button v-if="state.hasPermission('sys:zcharge:update') && [1].includes(processStatus) && handleMode == 'channel'" type="primary" link @click="queryChannel(id)">查询</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <!-- <add-or-update :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add-or-update> -->
    <withdraw-assign :key="assignKey" ref="withdrawAssignRef" @refreshDataList="state.getDataList"></withdraw-assign>
    <withdraw-success :key="successKey" ref="withdrawSuccessRef" @refreshDataList="state.getDataList"></withdraw-success>
    <withdraw-batch :key="batchKey" ref="batchRef" @refreshDataList="state.getDataList"></withdraw-batch>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, onMounted, watch, h } from "vue";

// import AddOrUpdate from "./zwithdraw-add-or-update.vue";
import WithdrawAssign from "./zwithdraw-assign.vue";
import WithdrawSuccess from "./zwithdraw-success.vue";
import WithdrawBatch from "./zwithdraw-batch.vue";

import baseService from "@/service/baseService";
import { ElMessage, ElMessageBox } from "element-plus";

import { useAppStore } from "@/store";
const store = useAppStore();

import { useI18n } from "vue-i18n";
const { t } = useI18n();

const view = reactive({
  getDataListURL: "/sys/zoo/org/withdraw/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/withdraw/export",
  deleteURL: "/sys/zoo/org/withdraw",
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

// const addKey = ref(0);
// const addOrUpdateRef = ref();
// const addOrUpdateHandle = (id?: number) => {
//   addKey.value++;
//   nextTick(() => {
//     addOrUpdateRef.value.init(id);
//   });
// };

// 分配渠道对话框

const assignKey = ref(1);
const withdrawSuccessRef = ref();
const withdrawAssignHandle = (id?: number) => {
  assignKey.value++;
  nextTick(() => {
    withdrawAssignRef.value.init(id);
  });
};

// 代付成功处理
const successKey = ref(1);
const withdrawAssignRef = ref();
const withdrawSuccessHandle = (id?: number) => {
  assignKey.value++;
  nextTick(() => {
    withdrawSuccessRef.value.init(id);
  });
};

// 批量
const batchKey = ref(1);
const batchRef = ref();
const batchHandle = (selected: any) => {
  console.log("selected: ", selected.length);
  if (selected.length == 0) {
    ElMessage.error("请选择要操作的记录");
    return;
  }
  batchKey.value++;
  nextTick(() => {
    batchRef.value.init(selected);
  });
};

// 查询渠道
const queryChannel = async (id: any) => {
  let res = await baseService.get(`/sys/zoo/org/withdraw/queryChannel?id=${id}`);
  if (res.code == 0) {
    ElMessage.success({
      message: t("prompt.success"),
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  }
};

// 手动通知
const manualNotify = async (id: any) => {
  let res = await baseService.get(`/sys/zoo/org/withdraw/manualNotify?id=${id}`);
  if (res.code == 0) {
    ElMessage.success({
      message: t("prompt.success"),
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  }
};

// 人工拒绝代付: 只有自营卡+渠道才允许拒绝
const withdrawReject = (id: any, processStatus: any, handleMode: any) => {
  console.log("reject is clicked");

  if (processStatus == 1) {
    let prefix = "";
    if (handleMode === "card") {
      prefix = "当前自营卡处理中";
    } else if (handleMode === "channel") {
      prefix = "当前渠道处理中";
    }

    ElMessageBox.confirm(`${prefix}，请确保没有付款！！！, 再决定是否拒绝商户代付,不然存在资金风险!!!`, "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    })
      .then(() => {
        // 用户点击了“确定”
        baseService.get(`/sys/zoo/org/withdraw/reject?id=${id}`).then((res) => {
          if (res.code == 0) {
            ElMessage({ type: "success", message: "处理成功!" });
            setTimeout(() => state.getDataList(), 500);
            return;
          }
          ElMessage({ type: "error", message: "处理失败" });
        });
      })
      .catch(() => {
        // 用户点击了“取消”
        ElMessage({ type: "info", message: "已取消" });
      });
  } else {
    // 用户点击了“确定”
    baseService.get(`/sys/zoo/org/withdraw/reject?id=${id}`).then((res) => {
      if (res.code == 0) {
        ElMessage({ type: "success", message: "处理成功!" });
        setTimeout(() => state.getDataList(), 500);
        return;
      }
      ElMessage({ type: "error", message: "处理失败" });
    });
  }
};

// 商户列表
const merchantList = ref<any[]>([]);
const getMerchantList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdraw/merchantList");
  merchantList.value = res.data;
};

// 代理列表 |代理跑分模式下才有
const agentList = ref<any[]>([]);
const getAgentList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdraw/agentList");
  agentList.value = res.data;
};

// 渠道列表
const channelList = ref<any[]>([]);
const getChannelList = async () => {
  let res = await baseService.get("/sys/zoo/org/withdraw/channelList");
  channelList.value = res.data;
};

// 自营卡列表
const cardList = ref<any[]>([]);
const getCardList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/cardList");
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
