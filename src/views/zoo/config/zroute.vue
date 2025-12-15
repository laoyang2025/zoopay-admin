<template>
  <div class="mod-zoo__zroute">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">

      <el-form-item>
        <el-select v-model="state.dataForm.merchantId" placeholder="商户" clearable>
          <el-option v-for="item in merchantList" :key="item.id" :value="item.id" :label="item.username"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.enabled" placeholder="启用状态" clearable>
          <el-option label="启用收款" value="1"></el-option>
          <el-option label="禁用收款" value="0"></el-option>
        </el-select>
      </el-form-item>


      <el-form-item>
        <el-select v-model="state.dataForm.processMode" placeholder="目标模式" clearable>
          <el-option label="渠道" value="channel"></el-option>
          <el-option v-if="store.state.user.processMode === 'agent'" label="代理" value="agent"></el-option>
          <el-option v-if="store.state.user.processMode === 'card'" label="自营卡" value="card"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zroute:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zroute:save')" type="primary" @click="batchHandle()">批量</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zroute:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="merchantId" label="商户ID" header-align="center" align="center" width="180"></el-table-column>

      <el-table-column prop="enabled" label="启用收款" header-align="center" align="center">
        <template v-slot="scope">
          <el-switch v-model="scope.row.enabled" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" inline-prompt active-text="启用" inactive-text="禁用" :active-value="1" :inactive-value="0" @change="handleSwitchChange(scope.row)" />
        </template>
      </el-table-column>

      <el-table-column prop="merchantName" label="商户名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="processMode" label="路由模式" header-align="center" align="center">
        <template v-slot="scope">
          {{ state.getDictLabel("handle_mode", scope.row.processMode) }}
        </template>
      </el-table-column>
      <el-table-column prop="objectId" label="目标ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="objectName" label="目标名称" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="weight" label="收款权重" header-align="center" align="center"></el-table-column>

      <!--  收款路由参数-->
      <el-table-column prop="chargeRate" label="收款扣率" header-align="center" align="center"></el-table-column>
      <el-table-column prop="payCode" label="支付编码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="bigAmount" label="大金额" header-align="center" align="center"></el-table-column>

      <!-- 操作列 -->
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zroute:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zroute:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <add-or-update :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add-or-update>
    <add-batch :key="addKey" ref="batchRef" @refreshDataList="state.getDataList"></add-batch>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch, onMounted } from "vue";
import AddOrUpdate from "./zroute-add-or-update.vue";
import AddBatch from "./zroute-add-batch.vue";
import baseService from "@/service/baseService";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { useAppStore } from "@/store";
const { t } = useI18n();
const store = useAppStore()

const view = reactive({
  getDataListURL: "/sys/zoo/org/route/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/route/export",
  deleteURL: "/sys/zoo/org/route",
  deleteIsBatch: true,
  dataForm: {
    routeType: "charge",
    merchantId: "",
    processMode: "",
    enabled: "",
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

// 添加
const addKey = ref(0);
const addOrUpdateRef = ref();
const addOrUpdateHandle = (id?: number) => {
  addKey.value++;
  nextTick(() => {
    addOrUpdateRef.value.init(id);
  });
};

// 批量添加
const batchKey = ref(0);
const batchRef = ref();
const batchHandle = (id?: number) => {
  batchKey.value++;
  nextTick(() => {
    batchRef.value.init(id);
  });
};


const handleSwitchChange = (row: any) => {
  const obj: any = {
    id: row.id,
    enabled: row.enabled
  };
  baseService.put("/sys/zoo/org/route", obj).then((res: any) => {
    ElMessage.success({
      message: t("prompt.success"),
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  });
};

// 商户列表
const merchantList = ref<any[]>([]);
const getMerchantList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/merchantList");
  merchantList.value = res.data;
};

onMounted(() => {
  getMerchantList()
})


</script>
