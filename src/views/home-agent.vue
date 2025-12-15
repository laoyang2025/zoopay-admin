<template>
  <div class="mod-home-agent">代理主页:{{store.state.user}}</div>
</template>

<script lang="ts" setup>
import { reactive, ref, useAttrs, computed } from "vue";
import { useAppStore } from "@/store";
import baseService from "@/service/baseService";
import { IObject } from "@/types/interface";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { onMounted } from "vue";
const { t } = useI18n();
const emit = defineEmits(["refreshDataList"]);

const store = useAppStore()
</script>
