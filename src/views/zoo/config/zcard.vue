<template>
  <div class="mod-zoo__config__zcard">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.accountUser" placeholder="账户名" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.accountNo" placeholder="账号" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zcard:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zcard:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>

      <!-- <el-table-column prop="accountIfsc" label="IFSC" header-align="center" align="center" show-overflow-tooltip></el-table-column> -->
      <el-table-column prop="accountBank" label="银行名" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="accountUser" label="账户名" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="accountNo" label="账号" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="accountUpi" label="UPI" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <!-- <el-table-column prop="accountInfo" label="信息" header-align="center" align="center" show-overflow-tooltip></el-table-column> -->
      <el-table-column prop="warningAmount" label="告警金额" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="bankBalance" label="银行余额" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="cardCode" label="卡代码" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="loginId" label="登录ID" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="password" label="登录密码" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="phone" label="手机号" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="initTimeout" label="登录超时" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="timeout" label="下载超时" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="gap" label="下载间隔" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="adminTimeout" label="管理等待" header-align="center" align="center" show-overflow-tooltip></el-table-column>

      <el-table-column prop="autoSms" label="自动短信" header-align="center" align="center" show-overflow-tooltip>
        <template v-slot="scope">
          <el-switch v-model="scope.row.autoSms" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" inline-prompt active-text="自动" inactive-text="推送" :active-value="1" :inactive-value="0" @change="handleSwitchChange(scope.row)" />
        </template>
      </el-table-column>

      <el-table-column prop="autoCaptcha" label="自动打码" header-align="center" align="center" show-overflow-tooltip>
        <template v-slot="scope">
          <el-switch v-model="scope.row.autoCaptcha" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" inline-prompt active-text="自动" inactive-text="推送" :active-value="1" :inactive-value="0" @change="handleSwitchChange(scope.row)" />
        </template>
      </el-table-column>

      <!-- <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column> -->

      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zcard:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zcard:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <add-or-update :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add-or-update>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import AddOrUpdate from "./zcard-add-or-update.vue";
import baseService from "@/service/baseService";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
const { t } = useI18n();
import { useAppStore } from "@/store";
const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/org/card/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/card/export",
  deleteURL: "/sys/zoo/org/card",
  deleteIsBatch: true,
  dataForm: {
    accountUser: "",
    accountNo: "",
    hold: ""
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

const addKey = ref(0);
const addOrUpdateRef = ref();
const addOrUpdateHandle = (id?: number) => {
  addKey.value++;
  nextTick(() => {
    addOrUpdateRef.value.init(id);
  });
};

const handleSwitchChange = (row: any) => {
  const obj: any = {
    id: row.id,
    autoSms: row.autoSms,
    autoCaptcha: row.autoCaptcha
  };
  baseService.put("/sys/zoo/org/card", obj).then((res) => {
    ElMessage.success({
      message: t("prompt.success"),
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  });
};
</script>
