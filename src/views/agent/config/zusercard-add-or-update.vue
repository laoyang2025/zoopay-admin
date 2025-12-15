<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item prop="userId" label="卡主">
        <el-select v-model="dataForm.userId" placeholder="选择卡主">
          <el-option v-for="item in userList" :key="item.id" :label="item.username" :value="item.id"></el-option>
        </el-select>
      </el-form-item>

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
            <ren-select v-model="dataForm.cardCode" dict-type="card_code" placeholder="卡代码"></ren-select>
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

  userId: "",
  username: "",
  enabled: "",

  accountIfsc: "",
  accountBank: "",
  accountUser: "",
  accountNo: "",
  accountUpi: "",
  accountInfo: "",

  cardCode: "",
  phone: "",

  loginId: "",
  password: "",

  runConfig: "{}",
  creator: "",
  createDate: "",
  updater: "",
  updateDate: ""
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
  runConfig: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = (id?: number) => {
  visible.value = true;
  dataForm.id = "";

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }
  getUserList();

  if (id) {
    getInfo(id);
  }
};

// 获取信息
const getInfo = (id: number) => {
  baseService.get("/sys/zoo/agent/usercard/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }

    const found = userList.value.find(u => u.id == dataForm.userId)
    console.log(found);
    dataForm.username = found.username;

    (!dataForm.id ? baseService.post : baseService.put)("/sys/zoo/agent/usercard", dataForm).then((res) => {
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

const userList = ref<any[]>([]);
const getUserList = async () => {
  let res = await baseService.get("/sys/zoo/agent/usercard/userList");
  userList.value = res.data;
};

defineExpose({
  init
});
</script>
