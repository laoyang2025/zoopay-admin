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
      <el-form-item label="代理" prop="agentId">
        <el-input v-model="dataForm.agentId" placeholder="代理"></el-input>
      </el-form-item>
      <el-form-item label="代理" prop="agentName">
        <el-input v-model="dataForm.agentName" placeholder="代理"></el-input>
      </el-form-item>
      <el-form-item label="对公户ID" prop="basketId">
        <el-input v-model="dataForm.basketId" placeholder="对公户ID"></el-input>
      </el-form-item>
      <el-form-item label="对公户名称" prop="basketUser">
        <el-input v-model="dataForm.basketUser" placeholder="对公户名称"></el-input>
      </el-form-item>
      <el-form-item label="对公户账号" prop="basketNo">
        <el-input v-model="dataForm.basketNo" placeholder="对公户账号"></el-input>
      </el-form-item>
      <el-form-item label="提现金额" prop="amount">
        <el-input v-model="dataForm.amount" placeholder="提现金额"></el-input>
      </el-form-item>
      <el-form-item label="提现户名" prop="accountUser">
        <el-input v-model="dataForm.accountUser" placeholder="提现户名"></el-input>
      </el-form-item>
      <el-form-item label="提现账号" prop="accountNo">
        <el-input v-model="dataForm.accountNo" placeholder="提现账号"></el-input>
      </el-form-item>
      <el-form-item label="提现银行" prop="accountBank">
        <el-input v-model="dataForm.accountBank" placeholder="提现银行"></el-input>
      </el-form-item>
      <el-form-item label="提现ifsc" prop="accountIfsc">
        <el-input v-model="dataForm.accountIfsc" placeholder="提现ifsc"></el-input>
      </el-form-item>
      <el-form-item label="状态" prop="processStatus">
        <el-input v-model="dataForm.processStatus" placeholder="状态"></el-input>
      </el-form-item>
      <el-form-item label="utr" prop="utr">
        <el-input v-model="dataForm.utr" placeholder="utr"></el-input>
      </el-form-item>
      <el-form-item label="图片" prop="pictures">
        <el-input v-model="dataForm.pictures" placeholder="图片"></el-input>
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
  agentId: "",
  agentName: "",
  basketId: "",
  basketUser: "",
  basketNo: "",
  amount: "",
  accountUser: "",
  accountNo: "",
  accountBank: "",
  accountIfsc: "",
  processStatus: "",
  utr: "",
  pictures: "",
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
  baseService.get("/sys/zoo/org/agentwithdraw/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zoo/org/agentwithdraw", dataForm).then((res) => {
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
