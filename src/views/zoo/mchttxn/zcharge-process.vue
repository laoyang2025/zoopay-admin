<template>
  <el-dialog v-model="visible" title="人工处理" :close-on-click-modal="false" :close-on-press-escape="false" width="600">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="商户名称" prop="merchantName" disabled>
        <el-input v-model="dataForm.merchantName" placeholder="商户" disabled></el-input>
      </el-form-item>

      <el-form-item label="商户单号" prop="orderId" disabled>
        <el-input v-model="dataForm.orderId" placeholder="商户单号" disabled></el-input>
      </el-form-item>

      <el-form-item label="金额" prop="amount" disabled>
        <el-input v-model="dataForm.amount" placeholder="金额" disabled></el-input>
      </el-form-item>

      <el-form-item label="修改金额" prop="realAmount">
        <el-input v-model="dataForm.realAmount" placeholder="修改金额"></el-input>
      </el-form-item>

      <el-form-item label="UTR" prop="utr">
        <el-input v-model="dataForm.utr" placeholder="输入UTR"></el-input>
      </el-form-item>

      <el-form-item label="UPI" prop="upi">
        <el-input v-model="dataForm.upi" placeholder="输入UPI"></el-input>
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
  merchantName: "",
  id: "",
  orderId: "",
  amount: "",
  realAmount: "",
  utr: "",
  upi: ""
});

const rules = ref({
  realAmount: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  utr: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  upi: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = (id?: number) => {
  visible.value = true;
  dataForm.id = "";
  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }
  getInfo(id);
};

// 获取信息
const getInfo = (id: number) => {
  baseService.get("/sys/zoo/org/charge/" + id).then((res) => {
    Object.assign(dataForm, res.data);
    dataForm.realAmount = dataForm.amount;
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    let { id, realAmount, utr, upi } = dataForm;
    let body = { id, realAmount, utr, upi };
    baseService.put("/sys/zoo/org/charge/manualProcess", body).then((res) => {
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
