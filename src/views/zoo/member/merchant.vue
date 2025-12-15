<template>
  <div class="mod-zoo__merchant">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.username" placeholder="商户名" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:user:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:user:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:user:export')" type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
    </el-form>

    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" @sort-change="state.dataListSortChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="商户ID" header-align="center" align="center" width="180"></el-table-column>

      <el-table-column prop="middleName" label="拓展方" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="username" label="商户名" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="balance" label="余额" header-align="center" align="center" width="120" show-overflow-tooltip>
        <template v-slot="scope"
          ><el-tag type="success">{{ scope.row.balance }}</el-tag></template
        >
      </el-table-column>
      <el-table-column prop="chargeMax" label="最大充值" header-align="center" align="center"></el-table-column>
      <el-table-column prop="chargeMin" label="最小充值" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawMax" label="最大提现" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawMin" label="最小提现" header-align="center" align="center"></el-table-column>
      <el-table-column prop="secretKey" label="安全密钥" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="whiteIp" label="白名单" header-align="center" align="center" show-overflow-tooltip></el-table-column>

      <el-table-column prop="status" :label="$t('user.status')" sortable="custom" header-align="center" align="center">
        <template v-slot="scope">
          <el-tag v-if="scope.row.status === 0" size="small" type="danger">{{ $t("user.status0") }}</el-tag>
          <el-tag v-else size="small" type="success">{{ $t("user.status1") }}</el-tag>
        </template>
      </el-table-column>

      <el-table-column prop="dev" label="阶段" header-align="center" align="center">
        <template v-slot="scope">
          <el-tag v-if="scope.row.dev == 1" size="small" type="danger">开发</el-tag>
          <el-tag v-else size="small" type="success">生产</el-tag>
        </template>
      </el-table-column>

      <el-table-column prop="autoWithdraw" label="自动代付" header-align="center" align="center">
        <template v-slot="scope">
          <el-tag v-if="scope.row.autoWithdraw === 0" size="small" type="danger">手动</el-tag>
          <el-tag v-else size="small" type="success">自动</el-tag>
        </template>
      </el-table-column>

      <el-table-column prop="createDate" :label="$t('user.createDate')" sortable="custom" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="260">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:user:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:user:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
          <el-button v-if="state.hasPermission('sys:user:update')" type="primary" link @click="resetGoogle(scope.row.id)">重置</el-button>
          <el-button v-if="state.hasPermission('sys:user:info')" type="primary" link @click="merchantApiHandle(scope.row.id)">参数</el-button>
          <el-button v-if="state.hasPermission('sys:user:update') && scope.row.dev == 1" type="primary" link @click="production(scope.row.id)">上线</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <add-or-update ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add-or-update>
    <merchant-api ref="merchantApiRef" @refreshDataList="state.getDataList"></merchant-api>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { reactive, ref, toRefs } from "vue";
import AddOrUpdate from "./merchant-add-or-update.vue";
import MerchantApi from "./merchant-api.vue";
import baseService from "@/service/baseService";
import { useAppStore } from "@/store";
const store = useAppStore();

import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";

const view = reactive({
  getDataListURL: "/sys/user/page",
  getDataListIsPage: true,
  deleteURL: "/sys/user",
  deleteIsBatch: true,
  exportURL: "/sys/user/export",
  dataForm: {
    username: "",
    gender: "",
    userType: "merchant"
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

const addOrUpdateRef = ref();
const addOrUpdateHandle = (id?: number) => {
  addOrUpdateRef.value.init(id);
};

// merchant api
const merchantApiRef = ref();
const merchantApiHandle = (id?: number) => {
  merchantApiRef.value.init(id);
};

//  reset google
const resetGoogle = (id: number) => {
  return baseService.get(`/sys/user/reset?id=${id}`).then((res) => {
    if (res.code == 0) {
      ElMessage.success({
        message: "成功",
        duration: 500,
        onClose: () => {
          state.getDataList();
        }
      });
    }
  });
};

// 上线
const production = async (id: number) => {
  const res = await baseService.post("/sys/user/production", { id: id, dev: 0 });
  if (res.code == 0) {
    ElMessage.success({
      message: "成功",
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  }
};
</script>
