<template>
  <el-dialog v-model="visible" title="调账操作" :close-on-click-modal="false" :close-on-press-escape="false" width="800">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="账户类型" prop="ownerType">
        <ren-select v-model="dataForm.ownerType" dict-type="owner_type" placeholder="账户类型" disabled></ren-select>
      </el-form-item>
      <el-form-item label="账户名" prop="ownerName">
        <el-input v-model="dataForm.ownerName" placeholder="账户名" disabled></el-input>
      </el-form-item>
      <el-form-item label="当前余额" prop="balance">
        <el-input v-model="dataForm.balance" placeholder="当前余额" disabled></el-input>
      </el-form-item>
      <el-form-item label="调账金额" prop="adjust">
        <el-input v-model="dataForm.adjust" placeholder="调账金额(元), 调增填正数, 调减负数"></el-input>
      </el-form-item>
      <el-form-item label="调账原因" prop="reason">
        <el-input v-model="dataForm.reason" placeholder="调账原因"></el-input>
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
  ownerType: "",
  ownerId: "",
  ownerName: "",
  balance: "",
  adjust: "",
  reason: ""
});

const rules = ref({
  adjust: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  reason: [{ required: true, message: t("validate.required"), trigger: "blur" }]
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
  baseService.get("/sys/zoo/org/balance/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    let { adjust, reason, id } = dataForm;
    baseService.get("/sys/zoo/org/balance/adjust", { adjust, reason, id }).then((res) => {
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
