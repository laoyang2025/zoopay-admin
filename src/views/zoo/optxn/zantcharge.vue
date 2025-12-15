<template>
  <div class="mod-sys__zantcharge">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.userName" placeholder="码农" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.assignType" placeholder="充值方式" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.basketId" placeholder="对公账户id" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.withdrawId" placeholder="提现ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.processStatus" placeholder="处理状态" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.settleFlag" placeholder="清算标志" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.createDate" placeholder="创建时间" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zantcharge:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zantcharge:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="userId" label="码农ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="userName" label="码农" header-align="center" align="center"></el-table-column>
      <el-table-column prop="amount" label="充值金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="assignType" label="充值方式" header-align="center" align="center"></el-table-column>
      <el-table-column prop="basketId" label="对公账户id" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawId" label="提现ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center"></el-table-column>
      <el-table-column prop="pictures" label="凭证" header-align="center" align="center"></el-table-column>
      <el-table-column prop="processStatus" label="处理状态" header-align="center" align="center"></el-table-column>
      <el-table-column prop="settleFlag" label="清算标志" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zantcharge:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zantcharge:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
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
import AddOrUpdate from "./zantcharge-add-or-update.vue";

const view = reactive({
  getDataListURL: "/sys/zoo/org/antcharge/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/antcharge/export",
  deleteURL: "/sys/zoo/org/antcharge",
  deleteIsBatch: true,
  dataForm: {
    userName: "",
    assignType: "",
    basketId: "",
    withdrawId: "",
    utr: "",
    processStatus: "",
    settleFlag: "",
    createDate: "",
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
