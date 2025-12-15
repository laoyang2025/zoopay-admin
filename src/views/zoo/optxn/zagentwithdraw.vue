<template>
  <div class="mod-sys__zagentwithdraw">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.agentId" placeholder="代理" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.basketId" placeholder="对公户ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.processStatus" placeholder="状态" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="utr" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zagentwithdraw:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zagentwithdraw:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="agentName" label="代理" header-align="center" align="center"></el-table-column>
      <el-table-column prop="basketUser" label="对公户名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="basketNo" label="对公户账号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="amount" label="提现金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountUser" label="提现户名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountNo" label="提现账号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="processStatus" label="状态" header-align="center" align="center"></el-table-column>
      <el-table-column prop="utr" label="utr" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zagentwithdraw:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zagentwithdraw:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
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
import AddOrUpdate from "./zagentwithdraw-add-or-update.vue";

const view = reactive({
  getDataListURL: "/sys/zoo/org/agentwithdraw/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/agentwithdraw/export",
  deleteURL: "/sys/zoo/org/agentwithdraw",
  deleteIsBatch: true,
  dataForm: {
    agentId: "",
    basketId: "",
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
