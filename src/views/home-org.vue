<template>
  <div>
    <div class="mod-home-org">机构主页</div>
    <p style="padding-left: 30px">
      <el-button type="primary" @click="warn()">warn</el-button>
      <el-button type="primary" @click="task()">task</el-button>
      <el-button type="primary" @click="sms()">sms</el-button>
      <el-button type="primary" @click="captcha()">captcha</el-button>
    </p>
  </div>
</template>

<script lang="ts" setup>
import baseService from "@/service/baseService";

const warn = async () => {
  const res = await baseService.get("/sys/zms/msg/testWarn");
  console.log(res);
  return res;
};
const task = async () => {
  const res = await baseService.get("/sys/zms/msg/testTask");
  console.log(res);
  return res;
};
const sms = async () => {
  const res = await baseService.get("/sys/zms/msg/testSms");
  console.log(res);
  return res;
};
const captcha = async () => {
  const res = await baseService.get("/sys/zms/msg/testCaptcha");
  console.log(res);
  return res;
};
</script>
