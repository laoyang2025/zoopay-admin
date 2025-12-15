<template>
  <div class="mod-sys__zuserlog">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.agentId" placeholder="" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.userId" placeholder="" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.cardId" placeholder="" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.cardUser" placeholder="卡户名" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.tn" placeholder="TN" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.chargeId" placeholder="收款ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zuserlog:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zuserlog:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="agentName" label="代理" header-align="center" align="center"></el-table-column>
      <el-table-column prop="username" label="卡主" header-align="center" align="center"></el-table-column>
      <el-table-column prop="cardUser" label="卡户名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="cardNo" label="卡号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center"></el-table-column>
      <el-table-column prop="tn" label="TN" header-align="center" align="center"></el-table-column>
      <el-table-column prop="amount" label="流水金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="balance" label="余额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="flag" label="记账方向" header-align="center" align="center"></el-table-column>
      <el-table-column prop="chargeId" label="收款ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="failCount" label="匹配失败" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center"></el-table-column>
      <el-table-column prop="updater" label="更新者" header-align="center" align="center"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zuserlog:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zuserlog:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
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
import AddOrUpdate from "./zuserlog-add-or-update.vue";

const view = reactive({
  getDataListURL: "/sys/zoo/org/userlog/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/userlog/export",
  deleteURL: "/sys/zoo/org/userlog",
  deleteIsBatch: true,
  dataForm: {
    agentId: "",
    userId: "",
    cardId: "",
    cardUser: "",
    utr: "",
    tn: "",
    chargeId: "",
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
