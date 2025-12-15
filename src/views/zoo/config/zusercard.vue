<template>
  <div class="mod-sys__zusercard">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-select v-model="state.dataForm.agentId" placeholder="代理" clearable>
          <el-option v-for="item in agentList" :label="item.username" :value="item.id" :key="item.id"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.enabled" placeholder="启用状态" clearable>
          <el-option label="启用" value="1"></el-option>
          <el-option label="禁用" value="0"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.accountUser" placeholder="账户名称" clearable></el-input>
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

      <!-- <el-form-item>
        <el-button v-if="state.hasPermission('sys:zusercard:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item> -->

      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zusercard:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="agentName" label="代理名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="username" label="卡主名称" header-align="center" align="center"></el-table-column>

      <el-table-column prop="enabled" label="启用状态" header-align="center" align="center">
        <template v-slot="scope">
          <el-switch v-model="scope.row.enabled" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" inline-prompt active-text="启用" inactive-text="禁用" :active-value="1" :inactive-value="0" @change="handleSwitchChange(scope.row)" />
        </template>
      </el-table-column>

      <el-table-column prop="accountIfsc" label="IFSC" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountBank" label="银行名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountUser" label="账户名称" header-align="center" align="center"></el-table-column>
      <el-table-column prop="accountNo" label="账号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center"></el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zusercard:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zusercard:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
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
import { nextTick, reactive, ref, toRefs, watch, onMounted } from "vue";
import AddOrUpdate from "./zusercard-add-or-update.vue";
import baseService from "@/service/baseService";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { useAppStore } from "@/store";
const store = useAppStore();
const { t } = useI18n();

const view = reactive({
  getDataListURL: "/sys/zoo/org/usercard/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/usercard/export",
  deleteURL: "/sys/zoo/org/usercard",
  deleteIsBatch: true,
  dataForm: {
    agentId: "",
    userId: "",
    enabled: "",
    accountUser: "",
    accountNo: ""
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
    chargeEnabled: row.chargeEnabled,
    withdrawEnabled: row.withdrawEnabled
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

const agentList = ref([]);

// 获取代理列表
const getAgentList = () => {
  baseService.get("/sys/zoo/org/usercard/agents", { userType: "agent" }).then((res) => {
    console.log(res);
    agentList.value = res.data;
  });
};

onMounted(() =>{
  getAgentList();
});

</script>
