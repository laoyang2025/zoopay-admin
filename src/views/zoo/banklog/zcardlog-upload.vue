<template>
  <el-dialog v-model="visible" title="上传流水" :close-on-click-modal="false" :close-on-press-escape="false" width="800">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="选择卡" prop="cardId">
        <el-select v-model="dataForm.cardId" placeholder="请选择卡">
          <el-option v-for="item in cardList" :key="item.id" :value="item.id" :label="`${item.accountUser}-${item.accountNo}`"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="上传流水" prop="cardId">
        <el-upload v-model:file-list="fileList" :headers="getUploadHeaders()" :action="uploadUrl" :limit="1">
          <el-button type="primary">选择文件</el-button>
        </el-upload>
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
import { getToken } from "@/utils/cache";

const uploadUrl = import.meta.env.VITE_APP_API + "/sys/zupload";
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const visible = ref(false);
const dataFormRef = ref();

const dataForm = reactive({
  cardId: "",
  log: ""
});
const fileList = ref();

const rules = ref({
  cardId: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = () => {
  visible.value = true;

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }
  loadCardList();
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    dataForm.log = fileList.value[0].response.data;
    baseService.get("/sys/zoo/org/cardlog/upload", dataForm).then((res) => {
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

const cardList = ref<any[]>([]);
const loadCardList = async () => {
  let res = await baseService.get("/sys/zoo/org/cardlog/cardList");
  cardList.value = res.data;
};

//
const getUploadHeaders = () => {
  return {
    Authorization: getToken()
  };
};

defineExpose({
  init
});
</script>
