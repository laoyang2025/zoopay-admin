<template>
  <div class="mod-zoo__balance__zbalance">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <ren-select v-model="state.dataForm.ownerType" placeholder="账户类型" dict-type="owner_type" clearable></ren-select>
      </el-form-item>
      <el-form-item>
        <el-input v-model="state.dataForm.ownerId" placeholder="账户id" clearable></el-input>
      </el-form-item>

      <!-- 查询商户余额 -->
      <el-form-item>
        <el-select v-model="state.dataForm.ownerId" placeholder="商户" clearable>
          <el-option v-for="item in merchantList" :key="item.id" :value="item.id" :label="item.username"></el-option>
        </el-select>
      </el-form-item>

      <!-- 代理跑分模式， 查询代理的余额 -->
      <el-form-item v-if="store.state.user.procceeMode === 'agent'">
        <el-select v-model="state.dataForm.ownerId" placeholder="商户" clearable>
          <el-option v-for="item in agentList" :key="item.id" :value="item.id" :label="item.username"></el-option>
        </el-select>
      </el-form-item>


      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zbalance:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zbalance:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="ownerType" label="账户类型" header-align="center" align="center">
        <template v-slot="scope">
          {{ state.getDictLabel("owner_type", scope.row.ownerType) }}
        </template>
      </el-table-column>
      <el-table-column prop="ownerId" label="账户ID" header-align="center" align="center"></el-table-column>
      <el-table-column prop="ownerName" label="账户名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="balance" label="余额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="version" label="版本" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column prop="updateDate" label="更新时间" header-align="center" align="center">
        <template v-slot="scope">
          {{ store.tf(scope.row.updateDate) }}
        </template>
      </el-table-column>

      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zbalance:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">调账</el-button>
        </template>
      </el-table-column>

    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <balance-adjust :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></balance-adjust>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import BalanceAdjust from "./zbalance-adjust.vue";
import { useAppStore } from "@/store";
import baseService from "@/service/baseService";
import { onMounted } from "vue";
const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/org/balance/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/balance/export",
  deleteURL: "/sys/zoo/org/balance/balance",
  deleteIsBatch: true,
  dataForm: {
    parentId: "",
    ownerType: "",
    ownerId: ""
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


// 商户列表
const merchantList = ref<any[]>([]);
const getMerchantList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/merchantList");
  merchantList.value = res.data;
};

// 代理列表
const agentList = ref<any[]>([]);
const getAgentList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/agentList");
  agentList.value = res.data;
};

onMounted(() => {
  getMerchantList()
  getAgentList()
})



</script>
