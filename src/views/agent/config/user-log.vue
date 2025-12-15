<template>
  <el-dialog v-model="visible" title="账务明细" :close-on-click-modal="false" :close-on-press-escape="false">
    <div class="mod-agent__config__userlog">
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
      </el-table>
      <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, toRefs, ref, useAttrs, computed } from "vue";
import { useAppStore } from "@/store";
import baseService from "@/service/baseService";
import { IObject } from "@/types/interface";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { onMounted } from "vue";
import useView from "@/hooks/useView";

const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const view = reactive({
  getDataListURL: "/sys/zoo/user/log/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/user/log/export",
  deleteURL: "/sys/zoo/user/rlog",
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

const store = useAppStore();

const visible = ref(false);
const dataForm = reactive({
  id: ""
});

const init = (id?: number) => {
  console.log("init user-log called", id);
  visible.value = true;
};

defineExpose({
  init
});

onMounted(() => {});
</script>

<style lang="less" scoped></style>
