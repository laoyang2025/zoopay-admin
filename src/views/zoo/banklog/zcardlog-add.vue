<template>
  <el-dialog v-model="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="rules" ref="dataFormRef" @keyup.enter="dataFormSubmitHandle()" label-width="120px">
      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="自营卡" prop="cardId">
            <el-select v-model="dataForm.cardId" placeholder="选择">
              <el-option v-for="item in cardList" :key="item.id" :value="item.id" :label="`${item.accountUser}-${item.accountNo}`"></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="银行余额" prop="balance">
            <el-input v-model="dataForm.balance" placeholder="实际余额"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="UTR" prop="utr">
            <el-input v-model="dataForm.utr" placeholder="UTR匹配值"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="TN" prop="tn">
            <el-input v-model="dataForm.tn" placeholder="TN匹配值"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="金额" prop="amount">
            <el-input v-model="dataForm.amount" placeholder="流水金额"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="方向" prop="flag">
            <el-select v-model="dataForm.flag" placeholder="入金/出金">
              <el-option label="出金" value="minus"></el-option>
              <el-option label="入金" value="plus"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="描述" prop="narration">
        <el-input v-model="dataForm.narration" placeholder="描述串"></el-input>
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
import { randstr } from "@/utils/utils";

const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const visible = ref(false);
const dataFormRef = ref();

const dataForm = reactive({
  cardId: "",
  cardUser: "",
  cardNo: "",
  utr: "4" + randstr(11),
  tn: "NA",
  narration: "NA",
  amount: "10000",
  balance: "1000000",
  flag: "plus"
});

const rules = ref({
  cardId: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  amount: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  balance: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  narration: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  utr: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  tn: [{ required: true, message: t("validate.required"), trigger: "blur" }],
  flag: [{ required: true, message: t("validate.required"), trigger: "blur" }]
});

const init = () => {
  visible.value = true;

  // 重置表单数据
  if (dataFormRef.value) {
    dataFormRef.value.resetFields();
  }

  loadCardList();
};

// 获取信息
const getInfo = (id: number) => {
  baseService.get("/sys/zoo/org/cardlog/" + id).then((res) => {
    Object.assign(dataForm, res.data);
  });
};

// 表单提交
const dataFormSubmitHandle = () => {
  dataFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return false;
    }

    const found = cardList.value.find((e: any) => e.id == dataForm.cardId);

    dataForm.cardUser = found.accountUser;
    dataForm.cardNo = found.accountNo;

    baseService.post("/sys/zoo/org/cardlog", dataForm).then((res) => {
      console.log("upload:", dataForm);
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

defineExpose({
  init
});
</script>
