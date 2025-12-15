<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false" width="900">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item label="商户" prop="merchantId">
        <el-select v-model="dataForm.merchantId" placeholder="选择商户">
          <el-option v-for="item in merchantList" :key="item.id" :label="item.username" :value="item.id"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="路由模式" prop="processMode">
        <el-select v-model="dataForm.processMode" dict-type="process_mode" placeholder="路由模式">
          <el-option label="渠道" value="channel"></el-option>
          <el-option v-if="store.state.user.processMode === 'agent'" label="代理" value="agent"></el-option>
          <el-option v-if="store.state.user.processMode === 'card'" label="自营卡" value="card"></el-option>
        </el-select>
      </el-form-item>
      <!--
      <el-form-item v-if="dataForm.processMode === 'card'" label="目标卡" prop="objectList">
        <el-select v-model="objectList" placeholder="选择卡" multiple>
          <el-option v-for="item in cardList" :key="item.id" :label="`${item.accountUser}-${item.accountNo}`" :value="item.id"></el-option>
        </el-select>
      </el-form-item> -->

      <el-form-item v-if="dataForm.processMode === 'card'" label="目标卡" prop="objectId">
        <el-select v-model="dataForm.objectId" placeholder="选择卡">
          <el-option v-for="item in cardList" :key="item.id" :label="item.accountUser" :value="item.id"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item v-if="dataForm.processMode === 'agent'" label="目标代理" prop="objectId">
        <el-select v-model="dataForm.objectId" placeholder="选择代理">
          <el-option v-for="item in agentList" :key="item.id" :label="item.username" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-if="dataForm.processMode === 'channel'" label="目标渠道" prop="objectId">
        <el-select v-model="dataForm.objectId" placeholder="选择渠道">
          <el-option v-for="item in channelList" :key="item.id" :label="item.channelLabel" :value="item.id"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="权重" prop="weight">
        <el-input v-model="dataForm.weight" placeholder="收款权重"></el-input>
      </el-form-item>

      <!-- 路由参数 -->
      <el-form-item label="支付代码" prop="payCode">
        <el-input v-model="dataForm.payCode" placeholder="支付代码"></el-input>
      </el-form-item>

      <el-form-item label="收款点位" prop="chargeRate">
        <el-input v-model="dataForm.chargeRate" placeholder="收款点位(0.01)"></el-input>
      </el-form-item>

      <el-form-item label="大金额" prop="bigAmount">
        <el-input v-model="dataForm.bigAmount" placeholder="大金额(元)"></el-input>
      </el-form-item>
    </el-form>
    <template v-slot:footer>
      <el-button @click="visible = false">{{ $t("cancel") }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle()">{{ $t("confirm") }}</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from "vue";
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
  deptName: "",
  merchantId: "",
  merchantName: "",
  processMode: "",

  // objectId: "",
  // objectName: "",

  objectList: [],

  weight: "100",

  routeType: "charge",
  payCode: "",
  chargeRate: "0.06",
  bigAmount: ""
});

const objectList = ref<any[]>([]);

const rules = ref({
  merchantId: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  processMode: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  objectId: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  weight: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  chargeRate: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  payCode: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = (id?: number) => {
  visible.value = true;
  dataForm.id = "";

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }

  // 加载所需数据
  Promise.all([getMerchantList(), getAgentList(), getCardList(), getChannelList()]).then(() => {
    if (id) {
      getInfo(id);
    }
  });

  // // 修改的话
  // if (id) {
  //   getInfo(id);
  // }
};

// 获取信息
const getInfo = (id: number) => {
  baseService.get("/sys/zoo/org/route/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    console.log(merchantList.value);
    const found: any = merchantList.value.find((e: any) => e.id === dataForm.merchantId);
    dataForm.merchantName = found.username;

    if (dataForm.processMode === "agent") {
      const found: any = agentList.value.find((e: any) => e.id === dataForm.objectId);
      dataForm.objectName = found.username;
    } else if (dataForm.processMode === "channel") {
      const found: any = channelList.value.find((e: any) => e.id === dataForm.objectId);
      dataForm.objectName = found.channelLabel;
    } else if (dataForm.processMode === "card") {
      const found: any = cardList.value.find((e: any) => e.id === dataForm.objectId);
      dataForm.objectName = found.accountUser;

      // let list: any = [];
      // for (let x of objectList.value) {
      //   const found: any = cardList.value.find((e: any) => {
      //     return e.id == x;
      //   });
      //   const item = { objectId: found.id, objectName: found.accountUser };
      //   console.log("item:", item);
      //   list.push(item);
      // }
      // console.log(list);
      // dataForm.objectList = list;
    }

    dataForm.deptName = store.state.user.deptName;
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zoo/org/route", dataForm).then((res) => {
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

const merchantList = ref([]);
const cardList = ref([]);
const agentList = ref([]);
const channelList = ref([]);

const getMerchantList = () => {
  baseService.get("/sys/zoo/org/route/merchants", { userType: "merchant" }).then((res) => {
    console.log(res);
    merchantList.value = res.data;
  });
};
const getAgentList = () => {
  baseService.get("/sys/zoo/org/route/agents", { userType: "agent" }).then((res) => {
    console.log(res);
    agentList.value = res.data;
  });
};

const getCardList = () => {
  baseService.get("/sys/zoo/org/route/cards", { userType: "agent" }).then((res) => {
    console.log(res);
    cardList.value = res.data;
  });
};

const getChannelList = () => {
  baseService.get("/sys/zoo/org/route/channels", { userType: "agent" }).then((res) => {
    console.log(res);
    channelList.value = res.data;
  });
};

onMounted(() => {});
</script>
