<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="username" label="商户名称">
            <el-input v-model="dataForm.username" :placeholder="$t('user.username')" :disabled="!dataForm.id ? false : true"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="realName" :label="$t('user.realName')">
            <el-input v-model="dataForm.realName" :placeholder="$t('user.realName')"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="password" :label="$t('user.password')" :class="{ 'is-required': !dataForm.id }">
            <el-input v-model="dataForm.password" type="password" :placeholder="$t('user.password')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="totpKey" label="谷歌密钥" v-if="dataForm.id">
            <el-input v-model="dataForm.totpKey" placeholder="谷歌密钥" readonly></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="dev" label="模式">
            <el-radio-group v-model="dataForm.dev">
              <el-radio :label="0">生产模式</el-radio>
              <el-radio :label="1">开发模式</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="status" :label="$t('user.status')">
            <el-radio-group v-model="dataForm.status">
              <el-radio :label="0">{{ $t("user.status0") }}</el-radio>
              <el-radio :label="1">{{ $t("user.status1") }}</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- <el-form-item prop="chargeRate" label="收款点位">
        <el-input v-model="dataForm.chargeRate" placeholder="收款点位"></el-input>
      </el-form-item> -->

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="withdrawRate" label="代付点位">
            <el-input v-model="dataForm.withdrawRate" placeholder="代付点位"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="withdrawFix" label="代付定额">
            <el-input v-model="dataForm.withdrawFix" placeholder="代付定额"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="chargeMax" label="最大充值">
            <el-input v-model="dataForm.chargeMax" placeholder="最大充值"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="chargeMin" label="最小充值">
            <el-input v-model="dataForm.chargeMin" placeholder="最小充值"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="withdrawMax" label="最大提现">
            <el-input v-model="dataForm.withdrawMax" placeholder="最大提现"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="withdrawMin" label="最小提现">
            <el-input v-model="dataForm.withdrawMin" placeholder="最小提现"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item prop="secretKey" label="密钥">
            <el-input v-model="dataForm.secretKey" placeholder="密钥"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="whiteIp" label="白名单">
            <el-input v-model="dataForm.whiteIp" placeholder="白名单"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item prop="autoWithdraw" label="自动代付">
        <el-radio-group v-model="dataForm.autoWithdraw">
          <el-radio :label="0">手动模式</el-radio>
          <el-radio :label="1">自动模式</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-row :gutter="24" v-if="store.state.user.userType == 'operation'">
        <el-col :span="12">
          <el-form-item prop="roleIdList" :label="$t('user.roleIdList')" class="role-list">
            <el-select v-model="dataForm.roleIdList" multiple :placeholder="$t('user.roleIdList')">
              <el-option v-for="role in roleList" :key="role.id" :label="role.name" :value="role.id"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="middleId" label="拓展方">
            <el-select v-model="dataForm.middleId" placeholder="拓展方">
              <el-option v-for="item in middleList" :key="item.id" :label="item.username" :value="item.id"></el-option>
            </el-select>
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
import { IObject } from "@/types/interface";
import { useI18n } from "vue-i18n";
import { useAppStore } from "@/store";
import { ElMessage } from "element-plus";
import { randstr } from "@/utils/utils";

const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);
const store = useAppStore();

const visible = ref(false);
const roleList = ref<any[]>([]);
const dataFormRef = ref();

const dataForm = reactive({
  id: "",
  username: "",
  deptId: "",
  deptName: "",
  password: "",
  totpKey: "",
  realName: "",
  gender: 0,
  roleIdList: [] as IObject[],
  postIdList: [] as IObject[],
  userType: "merchant",
  middleId: "",
  middleName: "",

  chargeMax: "300000",
  chargeMin: "200",
  withdrawMax: "500000",
  withdrawMin: "200",
  secretKey: randstr(32),
  whiteIp: "127.0.0.1",

  // chargeRate: "",
  withdrawRate: "0.02",
  withdrawFix: "6",

  status: 0,
  dev: 0,
  autoWithdraw: 0
});

const validatePassword = (rule: any, value: string, callback: (e?: Error) => any): any => {
  if (!dataForm.id && !/\S/.test(value)) {
    return callback(new Error(t("validate.required")));
  }
  callback();
};

// const validateConfirmPassword = (rule: any, value: string, callback: (e?: Error) => any): any => {
//   if (!dataForm.id && !/\S/.test(value)) {
//     return callback(new Error(t("validate.required")));
//   }
//   if (dataForm.password !== value) {
//     return callback(new Error(t("user.validate.confirmPassword")));
//   }
//   callback();
// };

const rules = ref({
  username: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  password: [{ validator: validatePassword, trigger: "blur" }],
  // confirmPassword: [{ validator: validateConfirmPassword, trigger: "blur" }],
  dev: [{ required: true, message: t("validate.required"), trigger: "blur" }],

  // chargeRate: [
  //   { required: true, message: t("validate.required"), trigger: "blur" },
  //   { type: "number", min: 0.01, max: 0.5, message: "充值点位在0.01-0.5之间", trigger: "blur" }
  // ],

  withdrawRate: [
    { required: true, message: t("validate.required"), trigger: "blur" }
    // { type: "number", min: 0.01, max: 0.5, message: "代付点位在0.01-0.5之间", trigger: "blur" }
  ],
  withdrawFix: [{ required: true, message: t("validate.required"), trigger: "blur" }],

  chargeMax: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  chargeMin: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  withdrawMax: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  withdrawMin: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  processMode: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  secretKey: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  whiteIp: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  autoWithdraw: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  status: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = async (id?: number) => {
  visible.value = true;
  dataForm.id = "";
  dataForm.deptId = "";

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }

  if (id) {
    await getInfo(id);
  }
  if (store.state.user.userType == "operation") {
    await getRoleList();
    await getMiddleList();
  }
};

// 获取角色列表
const getRoleList = () => {
  return baseService.get("/sys/role/list").then((res) => {
    roleList.value = res.data;
  });
};

// 获取信息
const getInfo = async (id: number) => {
  const res = await baseService.get(`/sys/user/${id}`);
  Object.assign(dataForm, res.data);
};

// 获取拓展方用户列表
const middleList = ref<any[]>([]);
const getMiddleList = async () => {
  baseService.get(`/sys/user/list?userType=middle`).then((res: any) => {
    middleList.value = res.data;
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }

    dataForm.deptId = store.state.user.deptId;
    dataForm.deptName = store.state.user.deptName;

    const found: any = middleList.value.find( e => e.id == dataForm.middleId);

    dataForm.middleName = found.username;

    (!dataForm.id ? baseService.post : baseService.put)("/sys/user", {
      ...dataForm,
      roleIdList: [...dataForm.roleIdList]
    }).then(() => {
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

<style lang="less" scoped>
.mod-zoo__merchant {
  .role-list {
    .el-select {
      width: 100%;
    }
  }
}
</style>
