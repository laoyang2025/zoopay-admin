<template>
  <el-dialog v-model="visible" title="批量处理" :close-on-click-modal="false" :close-on-press-escape="false" width="1200">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="处理笔数">
        <el-input v-model="count" placeholder="处理笔数" disabled></el-input>
      </el-form-item>

      <el-form-item label="处理订单" prop="id">
        <el-input v-model="dataForm.id" placeholder="处理订单"></el-input>
      </el-form-item>

      <el-form-item label="成功失败" prop="processStatus">
        <el-select v-model="dataForm.processStatus" placeholder="成功|失败">
          <el-option label="成功" :value="2"></el-option>
          <el-option label="失败" :value="3"></el-option>
          <el-option label="分配卡" :value="100"></el-option>
          <el-option label="分配渠道" :value="200"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item v-if="+dataForm.processStatus == 100" label="选择卡" prop="cardId">
        <el-select v-model="dataForm.cardId" placeholder="选择卡">
          <el-option v-for="item in cardList" :key="item.id" :label="`${item.accountNo}-${item.accountUser}`" :value="item.id"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item v-if="+dataForm.processStatus == 200" label="选择渠道" prop="channelId">
        <el-select v-model="dataForm.channelId" placeholder="选择渠道">
          <el-option v-for="item in channelList" :key="item.id" :label="`${item.channelName}-${item.channelLabel}`" :value="item.id"></el-option>
        </el-select>
      </el-form-item>

      <!-- <el-form-item label="UPI" prop="upi">
        <el-input v-model="dataForm.upi" placeholder="输入UPI"></el-input>
      </el-form-item> -->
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
import { ElMessage, ElMessageBox } from "element-plus";
import { useAppStore } from "@/store";
const store = useAppStore();

const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const visible = ref(false);
const dataFormRef = ref();

const dataForm = reactive({
  id: "",
  processStatus: "",
  cardId: "",
  channelId: ""
});
const count = ref(0);

const rules = ref({
  processStatus: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  id: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const cardList = ref<any[]>([]);
const channelList = ref<any[]>([]);

const init = (selected: any) => {
  visible.value = true;

  dataForm.id = selected.map((e: any) => e.id).join(",");
  count.value = selected.length;

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }

  // 加载卡列表
  baseService.get("/sys/zoo/org/withdraw/cards").then((res: any) => {
    cardList.value = res.data;
  });

  // 加载渠道列表
  baseService.get("/sys/zoo/org/withdraw/channelList").then((res: any) => {
    channelList.value = res.data;
  });
};

// 表单提交
const isSubmit = ref(false);
const dataFormSubmitHandle = () => {
  if (isSubmit.value) {
    return;
  }
  isSubmit.value = true;
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      isSubmit.value = false;
      return false;
    }
    let { id, processStatus, cardId, channelId } = dataForm;
    let body = { id, processStatus, cardId, channelId };

    // 人工成功: 只有自营卡+渠道才允许人工成功??
    ElMessageBox.confirm(`请确认后, 再做处理`, "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    })
      .then(() => {
        baseService.get("/sys/zoo/org/withdraw/batch", body).then((res) => {
          ElMessage.success({
            message: t("prompt.success"),
            duration: 500,
            onClose: () => {
              visible.value = false;
              emit("refreshDataList");
            }
          });
        });
      })
      .finally(() => {
        isSubmit.value = false;
      });
  });
};

defineExpose({
  init
});
</script>
