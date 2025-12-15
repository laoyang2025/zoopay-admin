<template>
  <div class="mod-sys__zcardlog">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">
      <el-form-item>
        <el-select v-model="state.dataForm.cardId" placeholder="选择卡">
          <el-option v-for="item in cardList" :key="item.id" :value="item.id" :label="`${item.accountUser}-${item.accountNo}`"></el-option>
        </el-select>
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
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="cardUser" label="账户名称" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="cardNo" label="账号" header-align="center" align="center" width="180" show-overflow-tooltip></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="tn" label="TN" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="narration" label="流水描述" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="amount" label="流水金额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="balance" label="余额" header-align="center" align="center"></el-table-column>
      <el-table-column prop="flag" label="记账方向" header-align="center" align="center">
        <template v-slot="scope">
          <el-tag v-if="scope.row.flag === 'plus'" type="success">入金</el-tag>
          <el-tag v-if="scope.row.flag === 'minus'" type="danger">出金</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="chargeId" label="收款ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="matchStatus" label="匹配结果" header-align="center" align="center" width="100">
        <template v-slot="{ row: { matchStatus }}">
          <el-tag v-if="matchStatus === 0" type="info">待匹配</el-tag>
          <el-tag v-if="matchStatus === 1" type="success">匹配成功</el-tag>
          <el-tag v-if="matchStatus === 2" type="danger">匹配失败</el-tag>
        </template>
      </el-table-column>

      <el-table-column prop="failCount" label="失败次数" header-align="center" align="center"></el-table-column>
      <el-table-column prop="createDate" label="创建时间" header-align="center" align="center" width="180">
        <template v-slot="{ row: { createDate } }">
          {{ store.tf(createDate) }}
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { reactive, ref, toRefs, watch, onMounted } from "vue";
import { useAppStore } from "@/store";
import baseService from "@/service/baseService";

const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/org/cardloghis/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/cardloghis/export",
  deleteURL: "/sys/zoo/org/cardloghis",
  deleteIsBatch: true,
  dataForm: {
    cardId: "",
    utr: "",
    tn: "",
    chargeId: ""
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });


// 卡列表
const cardList = ref<any[]>([]);
const loadCardList = async () => {
  let res = await baseService.get("/sys/zoo/org/cardloghis/cardList");
  cardList.value = res.data;
};

//
onMounted(() => {
  loadCardList();
});
</script>
