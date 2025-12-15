<template>
  <div class="mod-zoo__optxn__zwarning">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">

      <el-form-item>
        <el-input v-model="state.dataForm.msgType" placeholder="消息类型" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.msg" placeholder="商户单号, 平台单号, 备注等" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
      <!-- <el-form-item>
        <el-button v-if="state.hasPermission('sys:zwarning:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item> -->
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zwarning:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="msgType" label="消息类型" header-align="center" align="center"></el-table-column>
      <el-table-column prop="msg" label="消息体" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center">
        <template v-slot="scope">
          {{ store.tf(scope.row.createDate) }}
        </template>
      </el-table-column>

      <!-- <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zwarning:update')" type="primary" link @click="addOrUpdateHandle(scope.row.id)">{{ $t("update") }}</el-button>
          <el-button v-if="state.hasPermission('sys:zwarning:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
      </el-table-column> -->

    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <add-or-update :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add-or-update>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch } from "vue";
import AddOrUpdate from "./zwarning-add-or-update.vue";
import { useAppStore } from "@/store";
const store = useAppStore()

const view = reactive({
  getDataListURL: "/sys/zoo/org/warning/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/warning/export",
  deleteURL: "/sys/zoo/org/warning",
  deleteIsBatch: true,
  dataForm: {
    msgType: "",
    msg: "",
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
