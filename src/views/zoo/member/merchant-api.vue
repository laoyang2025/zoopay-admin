<template>
  <el-dialog v-model.trim="visible" title="API接入参数文档说明" :close-on-click-modal="false" :close-on-press-escape="false" width="900">
    <div>
      <h3>安全参数</h3>
      <p style="font-size: 14px">
        <span style="color: red; margin-right: 10px">AppKey</span><el-tag type="">{{ dataForm.deptId + "-" + dataForm.id }}</el-tag>
      </p>

      <p style="font-size: 14px">
        <span style="color: red; margin-right: 10px">接口密钥</span><el-tag type="">{{ dataForm.secretKey }}</el-tag>
      </p>
      <p style="font-size: 14px">
        <span style="color: red; margin-right: 10px">谷歌密钥</span><el-tag type="">{{ dataForm.totpKey }}</el-tag>
      </p>
      <el-divider></el-divider>

      <h3>代码下载</h3>
      <div style="margin-top: 10px; font-size: 16px">
        <p>
          1: <span>java</span>
          <a target="_blank" style="cursor: pointer" href="/merchantcode/java.tgz">下载</a>
        </p>
        <p>
          2: <span>接口文档</span>
          <a target="_blank" style="cursor: pointer" href="/merchantcode/access.md">下载</a>
        </p>
      </div>
    </div>
    <el-divider></el-divider>

    <div>
      <h3>API接口地址</h3>
      <div style="margin-top: 10px; font-size: 16px">
        <p>
          1: <span>收款地址:</span> <span> {{ `${httpUrl}/sys/zapi/charge` }} </span>
        </p>
        <p>
          2: <span>收款查询:</span> <span> {{ `${httpUrl}/sys/zapi/chargeQuery` }} </span>
        </p>
        <p>
          3: <span>代付地址:</span> <span> {{ `${httpUrl}/sys/zapi/withdraw` }} </span>
        </p>
        <p>
          4: <span>代付查询:</span> <span> {{ `${httpUrl}/sys/zapi/withdrawQuery` }} </span>
        </p>
        <p>
          5: <span>余额查询:</span> <span> {{ `${httpUrl}/sys/zapi/balance` }} </span>
        </p>
      </div>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import baseService from "@/service/baseService";
import { useAppStore } from "@/store";
import { reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);
const store = useAppStore();

const httpUrl: any = ref("");
const visible = ref(false);

const init = (id: number) => {
  visible.value = true;
  dataForm.id = "";
  dataForm.deptId = "";
  getInfo(id);
};

const dataForm = reactive({
  id: "",
  username: "",
  deptId: "",
  deptName: "",
  password: "",
  totpKey: "",

  chargeMax: "300000",
  chargeMin: "200",
  withdrawMax: "500000",
  withdrawMin: "200",
  secretKey: "1234567890",
  whiteIp: "127.0.0.1",

  // chargeRate: "",
  withdrawRate: "0.02",
  withdrawFix: "6",

  status: 0,
  dev: 0,
  autoWithdraw: 0
});

// 获取信息
const getInfo = (id: number) => {
  baseService.get(`/sys/user/${id}`).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

defineExpose({
  init
});
</script>
