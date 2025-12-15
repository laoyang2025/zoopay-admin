<template>
  <div class="mod-agent__txn__zlog">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-input v-model="state.dataForm.ownerId" placeholder="账户ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.factId" placeholder="事实ID" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <ren-select v-model="state.dataForm.factType" dict-type="fact_type" placeholder="事实类型" clearable></ren-select>
      </el-form-item>
      <el-form-item>
        <ren-select v-model="state.dataForm.ownerType" placeholder="账户类型" dict-type="owner_type" clearable></ren-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zlog:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zlog:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="balanceId" label="余额ID" header-align="center" align="center" width="180"></el-table-column>

      <el-table-column prop="ownerType" label="账户类型" header-align="center" align="center" width="100">
        <template v-slot="scope">
          {{ state.getDictLabel("owner_type", scope.row.ownerType) }}
        </template>
      </el-table-column>

      <el-table-column prop="ownerName" label="账户名称" header-align="center" align="center" width="100"></el-table-column>
      <el-table-column prop="factId" label="事实ID" header-align="center" align="center" width="180"></el-table-column>

      <el-table-column prop="factType" label="事实类型" header-align="center" align="left" width="180" show-overflow-tooltip>
        <template v-slot="scope">
          {{ state.getDictLabel("fact_type", scope.row.factType) }}
        </template>
      </el-table-column>
      <el-table-column prop="factMemo" label="事实说明" header-align="center" align="left" width="400" show-overflow-tooltip></el-table-column>

      <el-table-column prop="oldBalance" label="旧余额" header-align="center" align="center" width="100"></el-table-column>
      <el-table-column prop="factAmount" label="事实金额" header-align="center" align="center" width="100">
        <template v-slot="{ row: { factAmount } }">
          <el-tag v-if="factAmount >= 0" type="success">{{ factAmount }}</el-tag>
          <el-tag v-else type="danger">{{ factAmount }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="newBalance" label="新余额" header-align="center" align="center" width="100"></el-table-column>

      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="180">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>

      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('agent:zlog:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('agent:zlog:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
      </el-table-column>

    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import { useAppStore } from "@/store";
const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/agent/log/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/agent/log/export",
  deleteURL: "/sys/zoo/agent/log",
  deleteIsBatch: true,
  dataForm: {
    parentName: "",
    ownerId: "",
    ownerType: "",
    factId: "",
    factType: ""
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });


</script>
