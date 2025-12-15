<template>
  <div class="mod-sys__zcardlog">
    <el-form :inline="true" :model="state.dataForm" @keyup.enter="state.getDataList()">

      <el-form-item>
        <el-select v-model="state.dataForm.cardId" placeholder="选择卡" clearable>
          <el-option v-for="item in cardList" :key="item.id" :value="item.id" :label="`${item.accountUser}-${item.accountNo}`"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <ren-select v-model="state.dataForm.matchStatus" dict-type="match_status" placeholder="匹配状态"></ren-select>
      </el-form-item>

      <el-form-item>
        <el-select v-model="state.dataForm.flag" placeholder="出金/入金" clearable>
          <el-option value="plus" label="入金"></el-option>
          <el-option value="minus" label="出金"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.utr" placeholder="UTR" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.tn" placeholder="TN" clearable></el-input>
      </el-form-item>

      <el-form-item>
        <el-input v-model="state.dataForm.amount" placeholder="金额" clearable></el-input>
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
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zcardlog:save')" type="primary" @click="uploadHandle()">上传</el-button>
      </el-form-item>
      <el-form-item>
        <el-button v-if="state.hasPermission('sys:zcardlog:save')" type="primary" @click="addOrUpdateHandle()">{{ $t("add") }}</el-button>
      </el-form-item>
      <!-- <el-form-item>
        <el-button v-if="state.hasPermission('sys:zcardlog:delete')" type="danger" @click="state.deleteHandle()">{{ $t("deleteBatch") }}</el-button>
      </el-form-item> -->
    </el-form>
    <el-table v-loading="state.dataListLoading" :data="state.dataList" @selection-change="state.dataListSelectionChangeHandle" style="width: 100%">
      <!-- <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column> -->
      <el-table-column prop="id" label="ID" header-align="center" align="center" width="180"></el-table-column>
      <el-table-column prop="cardUser" label="账户名称" header-align="center" align="center" width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="cardNo" label="账号" header-align="center" align="center" width="180" show-overflow-tooltip></el-table-column>
      <el-table-column prop="utr" label="UTR" header-align="center" align="center" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="tn" label="TN" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="narration" label="流水描述" header-align="center" align="center" show-overflow-tooltip></el-table-column>
      <el-table-column prop="amount" label="流水金额" header-align="center" align="center" width="120"></el-table-column>
      <el-table-column prop="realAmount" label="订单金额" header-align="center" align="center" width="120"></el-table-column>
      <el-table-column prop="orderInfo" label="商户订单" header-align="center" align="center" width="180" show-overflow-tooltip></el-table-column>
      <el-table-column prop="balance" label="余额" header-align="center" align="center" show-overflow-tooltip></el-table-column>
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

      <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
        <template v-slot="scope">
          <el-button v-if="state.hasPermission('sys:zcardlog:delete')" type="primary" link @click="state.deleteHandle(scope.row.id)">{{ $t("delete") }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :current-page="state.page" :page-sizes="[10, 20, 50, 100]" :page-size="state.limit" :total="state.total" layout="total, sizes, prev, pager, next, jumper" @size-change="state.pageSizeChangeHandle" @current-change="state.pageCurrentChangeHandle"> </el-pagination>
    <!-- 弹窗, 新增 / 修改 -->
    <add :key="addKey" ref="addOrUpdateRef" @refreshDataList="state.getDataList"></add>
    <upload :key="uploadKey" ref="uploadRef" @refreshDataList="state.getDataList"></upload>
  </div>
</template>

<script lang="ts" setup>
import useView from "@/hooks/useView";
import { nextTick, reactive, ref, toRefs, watch, onMounted } from "vue";
import Add from "./zcardlog-add.vue";
import Upload from "./zcardlog-upload.vue";
import { useAppStore } from "@/store";
import baseService from "@/service/baseService";

const store = useAppStore();

const view = reactive({
  getDataListURL: "/sys/zoo/org/cardlog/page",
  getDataListIsPage: true,
  exportURL: "/sys/zoo/org/cardlog/export",
  deleteURL: "/sys/zoo/org/cardlog",
  deleteIsBatch: true,
  dataForm: {
    cardId: "",
    utr: "",
    tn: "",
    amount: "",
    chargeId: "",
    matchStatus:"",
    flag: "",
  }
});

const state = reactive({ ...useView(view), ...toRefs(view) });

// 新增加单条流水
const addKey = ref(0);
const addOrUpdateRef = ref();
const addOrUpdateHandle = (id?: number) => {
  addKey.value++;
  nextTick(() => {
    addOrUpdateRef.value.init();
  });
};

// 上传银行流水
const uploadKey = ref(0);
const uploadRef = ref();
const uploadHandle = (id?: number) => {
  addKey.value++;
  nextTick(() => {
    uploadRef.value.init();
  });
};

// 卡列表
const cardList = ref<any[]>([]);
const loadCardList = async () => {
  let res = await baseService.get("/sys/zoo/org/cardlog/cardList");
  cardList.value = res.data;
};

//
onMounted(() => {
  loadCardList();
});
</script>
