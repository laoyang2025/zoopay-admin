import { CacheToken } from "@/constants/cacheKey";
import { IObject } from "@/types/interface";
import { getSysRouteMap } from "@/router";
import baseService from "@/service/baseService";
import { removeCache } from "@/utils/cache";
import { mergeServerRoute } from "@/utils/router";
import { defineStore } from "pinia";
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"

import GSocket from "./gsocket";

dayjs.extend(utc)
dayjs.extend(timezone)


export const useAppStore = defineStore("useAppStore", {
  state: () => ({
    state: {
      appIsLogin: false, //是否登录
      appIsReady: false, //app数据是否就绪
      appIsRender: false, //app是否开始渲染内容
      permissions: [], //权限集合
      user: {
        createDate: "",
        deptId: "",
        deptName: "",
        email: "",
        gender: 0,
        headUrl: "",
        id: "",
        mobile: "",
        postIdList: "",
        realName: "",
        roleIdList: "",
        status: 0,
        superAdmin: 0,
        tenantCode: "",
        username: "",
        userType: "",

        // 填充机构信息
        c1Rate: "",
        c2Rate: "",
        antChargeRate: "",
        outRate: "",
        currency: "",
        processMode: "",
        timeZone: ""

      }, //用户信息
      dicts: [], //字典
      routes: [], //最终的路由集合
      menus: [], //菜单集合
      routeToMeta: {}, //url对应标题meta信息
      tabs: [], //tab标签页集合
      activeTabName: "", //tab当前焦点页
      closedTabs: [] //存储已经关闭过的tab
    } as IObject
  }),
  actions: {
    updateState(data: IObject) {
      Object.keys(data).forEach((x: string) => {
        this.state[x] = data[x];
      });
    },
    initApp() {
      return Promise.all([
        baseService.get("/sys/menu/nav"), //加载菜单
        baseService.get("/sys/menu/permissions"), //加载权限
        baseService.get("/sys/user/info"), //加载用户信息
        baseService.get("/sys/dict/type/all") //加载字典
      ]).then(([menus, permissions, user, dicts]) => {
        if (user.code !== 0) {
          console.error("初始化用户数据错误", user.msg);
        }
        const [routes, routeToMeta] = mergeServerRoute(menus.data || [], getSysRouteMap());
        this.updateState({
          permissions: permissions.data || [],
          user: user.data || {},
          dicts: dicts.data || [],
          routeToMeta: routeToMeta || {},
          menus: []
        });

        // 运营人员登录才有websocket
        if (user.data.userType === "operation") {
          console.log("运营登录");
          this.state["gsocket"] = new GSocket("/sys/zms/org", user.data.deptId).connect();
        } else if (user.data.userTye === "ant") {
          console.log("ant login");
        } else if (user.data.userTye === "user") {
          console.log("user login");
        }

        return routes;
      });
    },
    //退出
    logout() {
      removeCache(CacheToken, false);
      this.updateState({
        appIsLogin: false,
        permissions: [],
        user: {},
        dicts: [],
        menus: [],
        routes: [],
        tabs: [],
        activeTabName: ""
      });
    },

    // 格式化时间
    tf(val: string) {
      const tz = this.state.user.timezone;
      console.log("user:", this.state.user);
      if (val) {
        const date = new Date(val);
        return dayjs(date).tz(tz).format("YYYY-MM-DD HH:mm:ss");
        // const year = date.getFullYear();
        // const month = String(date.getMonth() + 1).padStart(2, "0"); // Add 1 to month because it is zero-based
        // const day = String(date.getDate()).padStart(2, "0");
        // const hours = String(date.getHours()).padStart(2, "0");
        // const minutes = String(date.getMinutes()).padStart(2, "0");
        // const seconds = String(date.getSeconds()).padStart(2, "0");
        // showTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      }
      return "";
    },

    // 格式化时间
    df(val: string) {
      const tz = this.state.user.timezone;
      if (val) {
        const date = new Date(val);
        return dayjs(date).tz(tz).format("YYYY-MM-DD");
        // const year = date.getFullYear();
        // const month = String(date.getMonth() + 1).padStart(2, "0"); // Add 1 to month because it is zero-based
        // const day = String(date.getDate()).padStart(2, "0");
        // const hours = String(date.getHours()).padStart(2, "0");
        // const minutes = String(date.getMinutes()).padStart(2, "0");
        // const seconds = String(date.getSeconds()).padStart(2, "0");
        // showTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      }
      return "";
    }


  }
});
