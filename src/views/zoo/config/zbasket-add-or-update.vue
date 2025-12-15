<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="启用" prop="enabled">
        <ren-radio-group v-model="dataForm.enabled" dict-type="enable_disable"></ren-radio-group>
      </el-form-item>
      <el-form-item label="公户户名" prop="accountUser">
        <el-input v-model="dataForm.accountUser" placeholder="公户户名"></el-input>
      </el-form-item>
      <el-form-item label="公户账号" prop="accountNo">
        <el-input v-model="dataForm.accountNo" placeholder="公户账号"></el-input>
      </el-form-item>
      <el-form-item label="公户银行" prop="accountBank">
        <el-input v-model="dataForm.accountBank" placeholder="公户银行"></el-input>
      </el-form-item>
      <el-form-item label="IFSC" prop="accountIfsc">
        <el-input v-model="dataForm.accountIfsc" placeholder="IFSC"></el-input>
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

  enabled: "",
  accountUser: "",
  accountNo: "",
  accountBank: "",
  accountIfsc: "",
  creator: "",
  createDate: "",
  updater: "",
  updateDate: "",
});

const rules = ref({
  enabled: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountUser: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountNo: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountBank: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountIfsc: [{ required: true, message: t("validate.required"), trigger: "blur" }],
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
  baseService.get("/sys/zoo/org/basket/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zoo/org/basket", dataForm).then((res) => {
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
