<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
    </el-form>
    <template v-slot:footer>
      <el-button @click="visible = false">{{ $t("cancel") }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle()">{{ $t("confirm") }}</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref } from "vue";
import baseService from "@/service/baseService";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const visible = ref(false);
const dataFormRef = ref();

const dataForm = reactive({
  id: "",
  deptId: "",
  deptName: "",
  merchantId: "",
  merchantName: "",
  merchantRate: "",
  orderId: "",
  amount: "",
  realAmount: "",
  merchantPrincipal: "",
  merchantFee: "",
  costRate: "",
  cost: "",
  ip: "",
  callbackUrl: "",
  notifyUrl: "",
  upi: "",
  utr: "",
  pictures: "",
  tn: "",
  processMode: "",
  processStatus: "",
  notifyTime: "",
  notifyStatus: "",
  notifyCount: "",
  settleFlag: "",
  channelLabel: "",
  channelId: "",
  channelRate: "",
  channelCost: "",
  channelOrder: "",
  agentId: "",
  agentName: "",
  userId: "",
  username: "",
  userCardId: "",
  userCardUser: "",
  userCardNo: "",
  antId: "",
  antP1: "",
  antP2: "",
  antName: "",
  p1Name: "",
  p2Name: "",
  antCardId: "",
  antCardUser: "",
  antCardNo: "",
  cardId: "",
  cardUser: "",
  cardNo: "",
  creator: "",
  createDate: "",
  updater: "",
  updateDate: "",
});

const rules = ref({
});

const init = (id?: number) => {
  visible.value = true;
  dataForm.id = "";

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }

  if (id) {
    getInfo(id);
  }
};

// 获取信息
const getInfo = (id: number) => {
  baseService.get("/sys/zcharge/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zcharge", dataForm).then((res) => {
      ElMessage.success({
        message: t("prompt.success"),
        duration: 500,
        onClose: () => {
          visible.value = false;
          emit("refreshDataList");
        }
      });
    });
  });
};

defineExpose({
  init
});
</script>