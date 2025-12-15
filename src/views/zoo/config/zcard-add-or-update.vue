<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="账户名" prop="accountUser">
            <el-input v-model="dataForm.accountUser" placeholder="账户名" :disabled="dataForm.id != ''"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="账号" prop="accountNo">
            <el-input v-model="dataForm.accountNo" placeholder="账号" :disabled="dataForm.id != ''"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="收款信息" prop="accountInfo">
            <el-input v-model="dataForm.accountInfo" placeholder="比如二维码内容"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="UPI" prop="accountUpi">
            <el-input v-model="dataForm.accountUpi" placeholder="UPI"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="IFSC" prop="accountIfsc">
            <el-input v-model="dataForm.accountIfsc" placeholder="IFSC"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="银行名" prop="accountBank">
            <el-input v-model="dataForm.accountBank" placeholder="银行名"></el-input>
          </el-form-item> </el-col
      ></el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="卡代码" prop="cardCode">
            <ren-select v-model="dataForm.cardCode" :dict-type="`${store.state.user.currency}_card_code`" placeholder="卡代码"></ren-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="dataForm.phone" placeholder="手机号"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="登录ID" prop="loginId">
            <el-input v-model="dataForm.loginId" placeholder="登录ID"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="登录密码" prop="password">
            <el-input v-model="dataForm.password" placeholder="登录密码"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="登录超时" prop="initTimeout">
            <el-input v-model="dataForm.initTimeout" placeholder="登录超时"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="下载超时" prop="timeout">
            <el-input v-model="dataForm.timeout" placeholder="下载超时"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="下载间隔" prop="gap">
            <el-input v-model="dataForm.gap" placeholder="下载间隔"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="sessionTimeout" label="会话超时">
            <el-input v-model="dataForm.sessionTimeout" placeholder="会话超时"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item  prop="autoSms" label="自动短信">
            <el-radio-group v-model="dataForm.autoSms">
              <el-radio :label="0">推送后台</el-radio>
              <el-radio :label="1">自动短信</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="autoCaptcha" label="自动打码">
            <el-radio-group v-model="dataForm.autoCaptcha">
              <el-radio :label="0">推送后台</el-radio>
              <el-radio :label="1">自动打码</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="告警金额" prop="warningAmount">
            <el-input v-model="dataForm.warningAmount" placeholder="告警金额(元)"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="管理等待" prop="adminTimeout">
            <el-input v-model="dataForm.adminTimeout" placeholder="当管理接管后，多长时间认为需要重启"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="设备ID" prop="deviceId">
            <el-input v-model="dataForm.deviceId" placeholder="设备ID"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="运行配置" prop="runConfig">
            <el-input v-model="dataForm.runConfig" placeholder="运行配置"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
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
import { useAppStore } from "@/store";
const store = useAppStore()
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const visible = ref(false);
const dataFormRef = ref();

const dataForm = reactive({
  id: "",
  deptId: "",
  deptName: "",
  accountIfsc: "",
  accountBank: "",
  accountUser: "",
  accountNo: "",
  accountInfo: "",
  accountUpi: "",
  warningAmount: "500000",
  cardCode: "",

  loginId: "",
  password: "",
  phone: "",
  initTimeout: "60",
  timeout: "120",
  gap: "30",
  sessionTimeout: "9999999",
  autoSms: "0",
  autoCaptcha: "0",
  adminTimeout: "300",

  deviceId: "NA",
  runConfig: "{}",
});

const rules = ref({
  accountIfsc: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountBank: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountUser: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountNo: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountUpi: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  accountInfo: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  warningAmount: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  loginId: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  password: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  cardCode: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  phone: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  initTimeout: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  timeout: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  gap: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  sessionTimeout: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  runConfig: [{ required: true, message: t("validate.required"), trigger: "blur" }]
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
  baseService.get("/sys/zoo/org/card/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
    (!dataForm.id ? baseService.post : baseService.put)("/sys/zoo/org/card", dataForm).then((res) => {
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
