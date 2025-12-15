<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="ID" prop="id">
        <el-input v-model="dataForm.id" placeholder="ID"></el-input>
      </el-form-item>
      <el-form-item label="机构ID" prop="deptId">
        <el-input v-model="dataForm.deptId" placeholder="机构ID"></el-input>
      </el-form-item>
      <el-form-item label="机构名称" prop="deptName">
        <el-input v-model="dataForm.deptName" placeholder="机构名称"></el-input>
      </el-form-item>
      <el-form-item label="码农ID" prop="antId">
        <el-input v-model="dataForm.antId" placeholder="码农ID"></el-input>
      </el-form-item>
      <el-form-item label="码农名称" prop="antName">
        <el-input v-model="dataForm.antName" placeholder="码农名称"></el-input>
      </el-form-item>
      <el-form-item label="卡ID" prop="cardId">
        <el-input v-model="dataForm.cardId" placeholder="卡ID"></el-input>
      </el-form-item>
      <el-form-item label="卡户名" prop="cardUser">
        <el-input v-model="dataForm.cardUser" placeholder="卡户名"></el-input>
      </el-form-item>
      <el-form-item label="卡号" prop="cardNo">
        <el-input v-model="dataForm.cardNo" placeholder="卡号"></el-input>
      </el-form-item>
      <el-form-item label="UTR" prop="utr">
        <el-input v-model="dataForm.utr" placeholder="UTR"></el-input>
      </el-form-item>
      <el-form-item label="流水描述" prop="narration">
        <el-input v-model="dataForm.narration" placeholder="流水描述"></el-input>
      </el-form-item>
      <el-form-item label="流水金额" prop="amount">
        <el-input v-model="dataForm.amount" placeholder="流水金额"></el-input>
      </el-form-item>
      <el-form-item label="余额" prop="balance">
        <el-input v-model="dataForm.balance" placeholder="余额"></el-input>
      </el-form-item>
      <el-form-item label="记账方向" prop="flag">
        <el-input v-model="dataForm.flag" placeholder="记账方向"></el-input>
      </el-form-item>
      <el-form-item label="TN" prop="tn">
        <el-input v-model="dataForm.tn" placeholder="TN"></el-input>
      </el-form-item>
      <el-form-item label="匹配收款ID" prop="chargeId">
        <el-input v-model="dataForm.chargeId" placeholder="匹配收款ID"></el-input>
      </el-form-item>
      <el-form-item label="失败次数" prop="failCount">
        <el-input v-model="dataForm.failCount" placeholder="失败次数"></el-input>
      </el-form-item>
      <el-form-item label="创建者" prop="creator">
        <el-input v-model="dataForm.creator" placeholder="创建者"></el-input>
      </el-form-item>
      <el-form-item label="创建时间" prop="createDate">
        <el-input v-model="dataForm.createDate" placeholder="创建时间"></el-input>
      </el-form-item>
      <el-form-item label="更新者" prop="updater">
        <el-input v-model="dataForm.updater" placeholder="更新者"></el-input>
      </el-form-item>
      <el-form-item label="更新时间" prop="updateDate">
        <el-input v-model="dataForm.updateDate" placeholder="更新时间"></el-input>
      </el-form-item>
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
  antId: "",
  antName: "",
  cardId: "",
  cardUser: "",
  cardNo: "",
  utr: "",
  narration: "",
  amount: "",
  balance: "",
  flag: "",
  tn: "",
  chargeId: "",
  failCount: "",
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
  baseService.get("/sys/zantlog/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zantlog", dataForm).then((res) => {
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