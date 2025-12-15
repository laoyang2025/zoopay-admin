<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false" :width="700">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">

      <!-- <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="收款启用" prop="chargeEnabled">
            <ren-radio-group v-model="dataForm.chargeEnabled" dict-type="enable_disable"></ren-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="代付启用" prop="withdrawEnabled">
            <ren-radio-group v-model="dataForm.withdrawEnabled" dict-type="enable_disable"></ren-radio-group>
          </el-form-item>
        </el-col>
      </el-row> -->

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="渠道名" prop="channelName">
            <el-input v-model="dataForm.channelName" placeholder="渠道名"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="展示名" prop="channelLabel">
            <el-input v-model="dataForm.channelLabel" placeholder="展示名" :disabled="!dataForm.id ? false : true"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="充值扣率" prop="chargeRate">
            <el-input v-model="dataForm.chargeRate" placeholder="充值扣率(example: 0.01)"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="告警金额" prop="warningAmount">
            <el-input v-model="dataForm.warningAmount" placeholder="告警金额(元)"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="提现扣率" prop="withdrawRate">
            <el-input v-model="dataForm.withdrawRate" placeholder="提现扣率(0.01)"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="提现定额" prop="withdrawFix">
            <el-input v-model="dataForm.withdrawFix" placeholder="提现定额(单笔定额-元)"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="接入号" prop="merchantId">
            <el-input v-model="dataForm.merchantId" placeholder="接入商户号"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="通道编码" prop="payCode">
            <el-input v-model="dataForm.payCode" placeholder="通道编码"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="收款地址" prop="chargeUrl">
        <el-input v-model="dataForm.chargeUrl" placeholder="收款地址"></el-input>
      </el-form-item>
      <el-form-item label="代付地址" prop="withdrawUrl">
        <el-input v-model="dataForm.withdrawUrl" placeholder="代付地址"></el-input>
      </el-form-item>
      <el-form-item label="收款查询" prop="chargeQueryUrl">
        <el-input v-model="dataForm.chargeQueryUrl" placeholder="收款查询"></el-input>
      </el-form-item>
      <el-form-item label="代付查询" prop="withdrawQueryUrl">
        <el-input v-model="dataForm.withdrawQueryUrl" placeholder="代付查询"></el-input>
      </el-form-item>
      <el-form-item label="余额查询" prop="balanceUrl">
        <el-input v-model="dataForm.balanceUrl" placeholder="余额查询"></el-input>
      </el-form-item>
      <el-form-item label="公钥" prop="publicKey">
        <el-input v-model="dataForm.publicKey" placeholder="公钥"></el-input>
      </el-form-item>
      <el-form-item label="私钥" prop="privateKey">
        <el-input v-model="dataForm.privateKey" placeholder="私钥"></el-input>
      </el-form-item>
      <el-form-item label="平台公钥" prop="platformKey">
        <el-input v-model="dataForm.platformKey" placeholder="平台公钥"></el-input>
      </el-form-item>
      <el-form-item label="白名单" prop="whiteIp">
        <el-input v-model="dataForm.whiteIp" placeholder="白名单"></el-input>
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
  channelName: "",
  channelLabel: "NA",
  chargeRate: "0.05",
  withdrawRate: "0.02",
  withdrawFix: "6",
  merchantId: "",
  payCode: "",
  warningAmount: "500000",
  chargeUrl: "NA",
  withdrawUrl: "NA",
  chargeQueryUrl: "NA",
  withdrawQueryUrl: "NA",
  balanceUrl: "NA",
  ext1: "",
  ext2: "",
  ext3: "",
  publicKey: "NA",
  privateKey: "NA",
  platformKey: "NA",
  whiteIp: "127.0.0.1",
});

const rules = ref({

  channelName: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  channelLabel: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  chargeRate: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  withdrawRate: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  withdrawFix: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  merchantId: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  payCode: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  balanceMemo: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  warningAmount: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  chargeUrl: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  withdrawUrl: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  chargeQueryUrl: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  withdrawQueryUrl: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  balanceUrl: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  publicKey: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  privateKey: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  platformKey: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  whiteIp: [{ required: true, message: t("validate.required"), trigger: "blur" }]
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
  baseService.get("/sys/zoo/org/channel/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zoo/org/channel", dataForm).then((res) => {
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
