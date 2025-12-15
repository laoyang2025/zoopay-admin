<template>
  <div class="mod-sys__vdchannel">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-select v-model="state.dataForm.channelLabel" placeholder="渠道" clearable>
          <el-option v-for="item in channelList" :key="item.id" :value="item.channelLabel" :label="item.channelLabel"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-date-picker v-model="state.dataForm.createDate" type="date" placeholder="日期" value-format="YYYY-MM-DD"/>
      </el-form-item>

      <el-form-item>
        <el-button @click="state.getDataList()">{{ $t("query") }}</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="info" @click="state.exportHandle()">{{ $t("export") }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" border @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column prop="createDate" label="日期" header-align="center" align="center">
        <template v-slot="scope">
          {{ store.df(scope.row.createDate) }}
        </template>
      </el-table-column>
      <el-table-column prop="successAmount" label="成功金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="success" label="成功笔数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="fail" label="失败笔数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="successRate" label="成功率" header-align="center" align="center"></el-table-column>
      <el-table-column prop="channelLabel" label="渠道" header-align="center" align="center"></el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
  </div>
</template>

<script lang="ts" setup>
import { useAppStore } from "@/store";
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch, onMounted } from "vue";
const store = useAppStore()
import baseService from "@/service/baseService";

const view = reactive({
  getDataListURL: "/sys/zoo/org/vdchannel/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/vdchannel/export",
  deleteURL: "/sys/zoo/org/vdchannel",
  deleteIsBatch: true,
  dataForm: {
    channelLabel: "",
    createDate: "",
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });


// 渠道列表
const channelList = ref<any[]>([]);
const getChannelList = async () => {
  let res = await baseService.get("/sys/zoo/org/charge/channelList");
  channelList.value = res.data;
};

onMounted(() => {
  getChannelList()
})


</script>
