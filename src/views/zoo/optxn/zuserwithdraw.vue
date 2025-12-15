<template>
  <div class="mod-sys__zuserwithdraw">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.agentId" placeholder="代理ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.userId" placeholder="卡主ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.basketId" placeholder="公户ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.accountUser" placeholder="账户名" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.accountNo" placeholder="账号" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.processStatus" placeholder="状态" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zuserwithdraw:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zuserwithdraw:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="agentName" label="代理名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="username" label="卡主名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="basketUser" label="公户名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="basketNo" label="公户账号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="amount" label="提现金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="outFee" label="提现费用" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountUser" label="账户名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountNo" label="账号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="processStatus" label="状态" header-align="center" align="center"></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zuserwithdraw:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zuserwithdraw:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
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
import AddOrUpdate from "./zuserwithdraw-add-or-update.vue";

const view = reactive({
  getDataListURL: "/sys/zoo/org/userwithdraw/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/withdraw/export",
  deleteURL: "/sys/zoo/org/withdraw",
  deleteIsBatch: true,
  dataForm: {
    agentId: "",
    userId: "",
    basketId: "",
    accountUser: "",
    accountNo: "",
    processStatus: "",
    utr: "",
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
</script>
