<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-form-item prop="username" :label="$t('user.username')">
        <el-input v-model="dataForm.username" :placeholder="$t('user.username')"></el-input>
      </el-form-item>
      <el-form-item prop="deptName" :label="$t('user.deptName')">
        <ren-dept-tree v-model="dataForm.deptId" :placeholder="$t('dept.title')" v-model:deptName="dataForm.deptName"></ren-dept-tree>
      </el-form-item>

      <el-form-item prop="password" :label="$t('user.password')" :class="{ 'is-required': !dataForm.id }">
        <el-input v-model="dataForm.password" type="password" :placeholder="$t('user.password')"></el-input>
      </el-form-item>
      <el-form-item prop="confirmPassword" :label="$t('user.confirmPassword')" :class="{ 'is-required': !dataForm.id }">
        <el-input v-model="dataForm.confirmPassword" type="password" :placeholder="$t('user.confirmPassword')"></el-input>
      </el-form-item>

      <el-form-item prop="realName" :label="$t('user.realName')">
        <el-input v-model="dataForm.realName" :placeholder="$t('user.realName')"></el-input>
      </el-form-item>
      <el-form-item prop="userType" label="用户类型">
        <ren-select v-model="dataForm.userType" dict-type="user_type" placeholder="用户类型"></ren-select>
      </el-form-item>

      <div v-if="dataForm.userType == 'merchant'">
        <el-form-item prop="dev" label="模式">
          <el-radio-group v-model="dataForm.dev">
            <el-radio label="0">生产模式</el-radio>
            <el-radio label="1">开发模式</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item prop="chargeMax" label="最大充值">
          <el-input v-model="dataForm.chargeMax" placeholder="最大充值"></el-input>
        </el-form-item>
        <el-form-item prop="chargeMin" label="最小充值">
          <el-input v-model="dataForm.chargeMin" placeholder="最小充值"></el-input>
        </el-form-item>

        <el-form-item prop="withdrawMax" label="最大提现">
          <el-input v-model="dataForm.withdrawMax" placeholder="最大提现"></el-input>
        </el-form-item>
        <el-form-item prop="chargeMin" label="最小提现">
          <el-input v-model="dataForm.chargeMin" placeholder="最小提现"></el-input>
        </el-form-item>

        <el-form-item prop="secretKey" label="密钥">
          <el-input v-model="dataForm.secretKey" placeholder="密钥"></el-input>
        </el-form-item>

        <el-form-item prop="whiteIp" label="白名单">
          <el-input v-model="dataForm.whiteIp" placeholder="白名单"></el-input>
        </el-form-item>

        <!-- @Schema(description = "充值路由")
    String chargeRoute;   // varchar(256) comment '充值路由: channela:100, channelb:100, local:100',
    @Schema(description = "定向充值卡")
    String chargeCards;   // varchar(256) comment '走哪些卡',
    @Schema(description = "定向代理收款")
    String chargeAgent;   // varchar(256) comment '走哪些代理',
    @Schema(description = "代付路由")
    String withdrawRoute; // varchar(256) comment '代付路由',
    @Schema(description = "定向付款卡")
    String withdrawCards; // varchar(256) comment '走哪些卡',
    @Schema(description = "定向代理付款")
    String withdrawAgent; // varchar(256) comment '走哪些代理',
    @Schema(description = "自动代付")
    Integer autoWithdraw; //  int          null comment '自动代付', -->

        <el-form-item prop="autoWithdraw" label="自动代付">
          <el-radio-group v-model="dataForm.autoWithdraw">
            <el-radio label="0">手动模式</el-radio>
            <el-radio label="1">自动模式</el-radio>
          </el-radio-group>
        </el-form-item>
      </div>
      <div v-else-if="dataForm.userType == 'agent'">
        <el-form-item prop="deposit" label="代理保证金">
          <el-input v-model="dataForm.deposit" placeholder="保证金"></el-input>
        </el-form-item>
        <el-form-item prop="agentRate" label="代理点位">
          <el-input v-model="dataForm.agentRate" placeholder="代理点位"></el-input>
        </el-form-item>
        <!--
        <el-form-item prop="accountIfsc" label="白名单">
          <el-input v-model="dataForm.accountIfsc" placeholder="白名单"></el-input>
        </el-form-item>
        <el-form-item prop="accountBank" label="白名单">
          <el-input v-model="dataForm.whiteIp" placeholder="白名单"></el-input>
        </el-form-item>
        <el-form-item prop="accountUser" label="代理卡用户">
          <el-input v-model="dataForm.whiteIp" placeholder="代理卡用户"></el-input>
        </el-form-item>
        <el-form-item prop="accountNo" label="代理卡号">
          <el-input v-model="dataForm.whiteIp" placeholder="代理卡号"></el-input>
        </el-form-item> -->
      </div>

      <!-- 卡主 -->
      <div v-else-if="dataForm.userType == 'user'"></div>

      <!-- 码农 -->
      <div v-else-if="dataForm.userType == 'ant'"></div>

      <!-- 运营 -->
      <div v-else-if="dataForm.userType == 'operation'"></div>

      <!-- 拓展方 -->
      <div v-else-if="dataForm.userType == 'middle'"></div>

      <!-- <el-form-item prop="gender" :label="$t('user.gender')">
        <ren-radio-group v-model="dataForm.gender" dict-type="gender"></ren-radio-group>
      </el-form-item>
      <el-form-item prop="email" :label="$t('user.email')">
        <el-input v-model="dataForm.email" :placeholder="$t('user.email')"></el-input>
      </el-form-item>
      <el-form-item prop="mobile" :label="$t('user.mobile')">
        <el-input v-model="dataForm.mobile" :placeholder="$t('user.mobile')"></el-input>
      </el-form-item> -->

      <el-form-item prop="roleIdList" :label="$t('user.roleIdList')" class="role-list">
        <el-select v-model="dataForm.roleIdList" multiple :placeholder="$t('user.roleIdList')">
          <el-option v-for="role in roleList" :key="role.id" :label="role.name" :value="role.id"></el-option>
        </el-select>
      </el-form-item>

      <!-- <el-form-item prop="postIdList" :label="$t('user.postIdList')" class="role-list">
        <el-select v-model="dataForm.postIdList" multiple :placeholder="$t('user.postIdList')">
          <el-option v-for="post in postList" :key="post.id" :label="post.postName" :value="post.id"></el-option>
        </el-select>
      </el-form-item> -->

      <el-form-item prop="status" :label="$t('user.status')">
        <el-radio-group v-model="dataForm.status">
          <el-radio :label="0">{{ $t("user.status0") }}</el-radio>
          <el-radio :label="1">{{ $t("user.status1") }}</el-radio>
        </el-radio-group>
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
import { isEmail, isMobile } from "@/utils/utils";
import { IObject } from "@/types/interface";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const visible = ref(false);
const roleList = ref<any[]>([]);
const postList = ref<any[]>([]);
const dataFormRef = ref();

const dataForm = reactive({
  id: "",
  username: "",
  deptId: "",
  deptName: "",
  password: "",
  confirmPassword: "",
  realName: "",
  gender: 0,
  email: "",
  mobile: "",
  roleIdList: [] as IObject[],
  postIdList: [] as IObject[],
  status: 1,
  userType: "",

  // 商户类用户
  dev: "",
  chargeMax: "",
  chargeMin: "",
  withdrawMax: "",
  withdrawMin: "",
  secretKey: "",
  whiteIp: "",
  chargeRoute: "",
  chargeCards: "",
  chargeAgent: "",
  withdrawRoute: "",
  withdrawCards: "",
  withdrawAgent: "",
  autoWithdraw: "",

  // 代理用户
  deposit: "",
  agentRate: "",
  accountIfsc: "",
  accountBank: "",
  accountUser: "",
  accountNo: "",

  // 卡主
  agentId: "",
  userRate: "",

  // 码农
  signIp: "",
  p1: "",
  p2: "",
  rcode: "",
  memo: "",
  totalCharge: "",
  totalCollect: "",
  totalIncome: "",
  totalC1: "",
  totalC2: "",
  c1: "",
  c2: ""
});

const validatePassword = (rule: any, value: string, callback: (e?: Error) => any): any => {
  if (!dataForm.id && !/\S/.test(value)) {
    return callback(new Error(t("validate.required")));
  }
  callback();
};
const validateConfirmPassword = (rule: any, value: string, callback: (e?: Error) => any): any => {
  if (!dataForm.id && !/\S/.test(value)) {
    return callback(new Error(t("validate.required")));
  }
  if (dataForm.password !== value) {
    return callback(new Error(t("user.validate.confirmPassword")));
  }
  callback();
};
// const validateEmail = (rule: any, value: string, callback: (e?: Error) => any): any => {
//   if (value && !isEmail(value)) {
//     return callback(new Error(t("validate.format", { attr: t("user.email") })));
//   }
//   callback();
// };
// const validateMobile = (rule: any, value: string, callback: (e?: Error) => any): any => {
//   if (value && !isMobile(value)) {
//     return callback(new Error(t("validate.format", { attr: t("user.mobile") })));
//   }
//   callback();
// };
const rules = ref({
  username: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  deptName: [{ required: true, message: t("validate.required"), trigger: "change" }],
  password: [{ validator: validatePassword, trigger: "blur" }],
  confirmPassword: [{ validator: validateConfirmPassword, trigger: "blur" }],
  realName: [{ required: true, message: t("validate.required"), trigger: "blur" }]
  // email: [{ validator: validateEmail, trigger: "blur" }],
  // mobile: [{ validator: validateMobile, trigger: "blur" }]
});

const init = (id?: number) => {
  visible.value = true;
  dataForm.id = "";
  dataForm.deptId = "";

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }

  Promise.all([getRoleList(), getPostList()]).then(() => {
    if (id) {
      getInfo(id);
    }
  });
};

// 获取角色列表
const getRoleList = () => {
  return baseService.get("/sys/role/list").then((res) => {
    roleList.value = res.data;
  });
};

// 获取岗位列表
const getPostList = () => {
  return baseService.get("/sys/post/list").then((res) => {
    postList.value = res.data;
  });
};

// 获取信息
const getInfo = (id: number) => {
  baseService.get(`/sys/user/${id}`).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }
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
.mod-sys__user {
  .role-list {
    .el-select {
      width: 100%;
    }
  }
}
</style>
