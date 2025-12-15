<template>
  <div class="mod-sys__zchannel">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zchannel:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zchannel:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>

      <!-- <el-table-column prop="chargeEnabled" label="收款启用" header-align="center" align="center">
        <template v-slot="scope">
          <el-switch v-model="scope.row.chargeEnabled" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" inline-prompt active-text="启用" inactive-text="禁用" :active-value="1" :inactive-value="0" @change="handleSwitchChange(scope.row)" />
        </template>
      </el-table-column>
      <el-table-column prop="withdrawEnabled" label="代付启用" header-align="center" align="center">
        <template v-slot="scope">
          <el-switch v-model="scope.row.withdrawEnabled" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" inline-prompt active-text="启用" inactive-text="禁用" :active-value="1" :inactive-value="0" @change="handleSwitchChange(scope.row)" />
        </template>
      </el-table-column> -->

      <el-table-column prop="channelName" label="渠道名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="channelLabel" label="展示名" header-align="center" align="center"></el-table-column>
      <el-table-column prop="chargeRate" label="充值扣率" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawRate" label="提现扣率" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawFix" label="提现定额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="merchantId" label="接入号" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="payCode" label="通道编码" header-align="center" align="center"></el-table-column>

      <el-table-column prop="balanceMemo" label="余额详情" header-align="center" align="center"></el-table-column>
      <el-table-column prop="balance" label="实际余额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="warningAmount" label="告警金额" header-align="center" align="center"></el-table-column>

      <!-- <el-table-column prop="chargeUrl" label="收款地址" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawUrl" label="代付地址" header-align="center" align="center"></el-table-column>
      <el-table-column prop="chargeQueryUrl" label="收款查询" header-align="center" align="center"></el-table-column>
      <el-table-column prop="withdrawQueryUrl" label="代付查询" header-align="center" align="center"></el-table-column>
      <el-table-column prop="balanceUrl" label="余额查询" header-align="center" align="center"></el-table-column> -->

      <el-table-column prop="whiteIp" label="白名单" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="160">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="200">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zchannel:update')" type="primary" link @click="refreshBalance(scope.row.id)">刷新</el-button>
          <el-button v-if="state.hasPermission('sys:zchannel:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zchannel:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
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
import AddOrUpdate from "./zchannel-add-or-update.vue";
import baseService from "@/service/baseService";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { useAppStore } from "@/store";
const { t } = useI18n();
const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/org/channel/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/channel/export",
  deleteURL: "/sys/zoo/org/channel",
  deleteIsBatch: true,
  dataForm: {}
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
  baseService.put("/sys/zoo/org/channel", obj).then((res) => {
    ElMessage.success({
      message: t("prompt.success"),
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  });
};

// 查询余额
const refreshBalance = async (id: any) => {
  const res: any = await baseService.get(`/sys/zoo/org/channel/refresh?id=${id}`);
  if (res.code == 0) {
    ElMessage.success({
      message: t("prompt.success"),
      duration: 500,
      onClose: () => {
        state.getDataList();
      }
    });
  }
};
</script>
