import { initI18n } from "@/i18n";
import router from "@/router";
import baseService from "@/service/baseService";
import { getValueByKeys, randstr } from "@/utils/utils";
import type { Action } from "element-plus";
import { ElMessage, ElMessageBox } from "element-plus";
import taskAudio from "../assets/audio/task.wav";
import smsAudio from "../assets/audio/sms.wav";
import warnAudio from "../assets/audio/warning.wav";

// 新任务
const taskPlay = () => {
  const audio = new Audio(taskAudio); // 替换成你的音频文件路径
  audio.play();
};

// 短信/验证码
const smsPlay = () => {
  const audio = new Audio(smsAudio); // 替换成你的音频文件路径
  audio.play();
};

// 告警
const warnPlay = () => {
  const audio = new Audio(warnAudio); // 替换成你的音频文件路径
  audio.play();
};

// 告警处理
const warnHandler = (prompt: any) => {
  warnPlay();
  ElMessageBox.alert(prompt, "告警", {
    confirmButtonText: "确定",
    showClose: true,
    closeOnClickModal: true,
    callback: () => {
      console.log("关闭定时器");
    }
  });
  // 启动 60 秒倒计时
  setTimeout(() => {
    console.log("告警提示超时");
    ElMessageBox.close();
  }, 10 * 1000);
};

// 任务处理:  data是个url路由
const taskHandler = (prompt: string, data: any) => {
  taskPlay();
  ElMessageBox.alert(prompt, "告警", {
    confirmButtonText: "确定",
    showClose: true,
    closeOnClickModal: true,
    callback: () => {
      router.push(data);
    }
  });
  // 启动 10 秒倒计时
  setTimeout(() => {
    console.log("任务提示超时");
    ElMessageBox.close();
  }, 10 * 1000);
};

// 短信处理: data: { phone, callback, timeout}
const smsHandler = (prompt: any, data: any) => {
  smsPlay();
  const { phone, callback, timeout } = data;
  let timeoutHandle: any = null;
  const msgBox: any = ElMessageBox.prompt(prompt, `${phone}:新的短信任务, timeout:${timeout}`, {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    inputPlaceholder: "输入短信验证码",
    closeOnClickModal: true,
  })
    .then(({ value }) => {
      baseService.get(callback, { otp: value }).then((res: any) => {
        if (res.code == 0) {
          ElMessage({
            showClose: true,
            type: "success",
            message: "提交成功"
          });
        }
        clearTimeout(timeoutHandle);
      });
    })
    .catch(() => {
      ElMessage({
        showClose: true,
        type: "info",
        message: "取消输入"
      });
      clearTimeout(timeoutHandle);
    });

  timeoutHandle = setTimeout(() => {
    ElMessageBox.close()
  }, timeout * 1000);

};

// 验证码处理
const captchaHandler = (prompt: any, data: any) => {
  smsPlay();
  const { image, callback, timeout } = data;
  const base64ImageData = `data:image/png;base64,${image}`;
  let timeoutHandle: any = null;
  const msgBox: any = ElMessageBox.prompt(`<img src="${base64ImageData}" />`, prompt, {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    inputPlaceholder: "请输入图形验证码",
    closeOnClickModal: false,
    dangerouslyUseHTMLString: true
  })
    .then(({ value }) => {
      baseService.get(callback, { otp: value }).then((res: any) => {
        if (res.code == 0) {
          ElMessage({
            showClose: true,
            type: "success",
            message: "提交成功"
          });
        }
        clearTimeout(timeoutHandle);
      });
    })
    .catch(() => {
      ElMessage({
        showClose: true,
        type: "info",
        message: "取消输入"
      });
      clearTimeout(timeoutHandle);
    });

  // 启动倒计时
  timeoutHandle = setTimeout(() => {
    console.log("验证码任务超时");
    ElMessageBox.close();
  }, timeout * 1000);
};

const handlerMap: any = {
  warn: warnHandler,
  task: taskHandler,
  sms: smsHandler,
  captcha: captchaHandler
};


export default class GSocket {
  baseUri: any;
  socketId: any;
  websocket: any;
  timeoutHandle: any;
  httpUrl: string;
  cnt = 0;
  heartbeat = 1
  uuid = randstr(9)

  constructor(baseUri: any, socketId: any) {
    this.baseUri = baseUri;
    this.socketId = socketId;
    const url = getValueByKeys(window, "SITE_CONFIG.apiURL").replace("http", "ws"); // 你的WebSocket服务器地址
    this.httpUrl = `${url}${baseUri}/${socketId}`;
    console.log("httpUrl:", this.httpUrl);
    setInterval(() => {
      if (this.websocket) {
        try {
          console.log("发送心跳..")
          this.websocket.send(`heartbeat-${this.uuid}-${this.heartbeat}`);
          this.heartbeat += 1
        } catch (e) {
          console.log("send heartbeat failed")
        }
      }
    }, 5000)
    return this;
  }

  connect() {
    this.cnt += 1;
    console.log("开始连接:", this.cnt);
    this.websocket = new WebSocket(this.httpUrl);

    // 连接信息
    this.websocket.onopen = (event: any) => {
      console.log(`连接成功:${this.cnt}`)
    };

    // 收到信息
    this.websocket.onmessage = (event: any) => {
      const res = event.data;
      try {
        const mes: any = JSON.parse(res);
        const { data, msgType, prompt } = mes;
        const handler = handlerMap[msgType];
        handler(prompt, data);
      } catch(e) {
        console.log("can not process message event:", event)
      }
    };

    // 当WebSocket连接关闭时
    this.websocket.onclose = (event: any) => {
      console.log("onclose:", this.cnt, event);
      this.reconnect();
    };

    // 当发生错误时
    this.websocket.onerror = (event: any) => {
      console.log("发生错误:", this.cnt, event)
      this.reconnect();
    };

    return this;
  }

  // 重连函数
  reconnect() {
    clearTimeout(this.timeoutHandle);
    // this.websocket.close(1000, "client close");
    this.timeoutHandle = setTimeout(() => {
      this.connect();
    }, 5000);
  }
}
