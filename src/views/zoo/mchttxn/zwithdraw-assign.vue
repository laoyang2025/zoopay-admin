<template>
  <el-dialog v-model="visible" title="分配" :close-on-click-modal="false" :close-on-press-escape="false" width="900">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="处理模式" prop="handleMode">
        <el-select v-model="dataForm.handleMode" placeholder="处理模式">
          <el-option value="channel" label="渠道"></el-option>
          <el-option v-if="store.state.user.processMode == 'card'" value="card" label="自营卡"></el-option>
          <el-option v-if="store.state.user.processMode == 'agent'" value="agent" label="跑分代理"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item v-if="dataForm.handleMode == 'agent'" label="选择代理" prop="agentId">
        <el-select v-model="dataForm.agentId" placeholder="选择代理">
          <el-option v-for="item in agentList" :key="item.id" :label="item.objectName" :value="item.objectId"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item v-if="dataForm.handleMode == 'card'" label="选择卡" prop="cardId">
        <el-select v-model="dataForm.cardId" placeholder="选择卡">
          <el-option v-for="item in cardList" :key="item.id" :label="item.objectName" :value="item.objectId"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item v-if="dataForm.handleMode == 'channel'" label="选择渠道" prop="channelId">
        <el-select v-model="dataForm.channelId" placeholder="选则渠道">
          <el-option v-for="item in channelList" :key="item.id" :label="item.objectName" :value="item.objectId"></el-option>
        </el-select>
      </el-form-item>

      <!-- 码农跑分，是自动分配到交易大厅的 -->
    </el-form>
    <template v-slot:footer>
      <el-button @click="visible = false">{{ $t("cancel") }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle()">{{ $t("confirm") }}</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, computed } from "vue";
import baseService from "@/service/baseService";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);
import { useAppStore } from "@/store";
const store = useAppStore();

const visible = ref(false);
const dataFormRef = ref();

const dataForm = reactive({
  id: "",
  handleMode: "",
  cardId: "",
  channelId: "",
  agentId: "",
  merchantId: ""
});

const rules = ref({
  handleMode: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = (id: number) => {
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
  baseService.get("/sys/zoo/org/withdraw/" + id).then((res) => {
    Object.assign(dataForm, res.data);
    //加载商户路由信息
    loadRoute(dataForm.merchantId);
  });
};

// 加载商户路由信息
const routeInfo = ref([]);
const channelList = ref([]);
const cardList = ref([]);
const agentList = ref([]);
const loadRoute = (merchantId: any) => {
  baseService.get(`/sys/zoo/org/withdraw/route?merchantId=${merchantId}`).then((res) => {
    routeInfo.value = res.data;
    channelList.value = res.data.filter((e: any) => e.processMode === "channel" && e.objectName != "本地渠道");
    agentList.value = res.data.filter((e: any) => e.processMode === "agent");
    cardList.value = res.data.filter((e: any) => e.processMode === "card");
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
    let { id, handleMode, cardId, channelId, agentId, merchantId } = dataForm;
    baseService
      .put("/sys/zoo/org/withdraw/assign", { id, handleMode, cardId, channelId, agentId, merchantId })
      .then((res) => {
        ElMessage.success({
          message: t("prompt.success"),
          duration: 500,
          onClose: () => {
            visible.value = false;
            emit("refreshDataList");
          }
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
