import axios from "axios";
import { getCookie, isLogin } from '../utils/authority'
import pinia from "../store/pinia";
import { useLibraryStore } from '../store/libraryStore'

const libraryStore = useLibraryStore(pinia)

import { noticeOpen } from "./dialog";
const request = axios.create({
    baseURL: 'http://localhost:36530',
    withCredentials: true,
    timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use(function (config) {
  try {
    if (!config.params) config.params = {}
    if(config.url != '/login/qr/check' && isLogin())
      config.params.cookie = `MUSIC_U=${getCookie('MUSIC_U')};`;
    if(libraryStore.needTimestamp.indexOf(config.url) != -1) {
      config.params.timestamp = new Date().getTime()
    }
  } catch(e) {
    console.error('Request interceptor error:', e)
  }
    return config;
  }, function (error) {
    noticeOpen("发起请求错误", 2)
    return Promise.reject(error);
});

// 响应拦截器
request.interceptors.response.use(function (response) {
    return response.data
  }, function (error) {
    let msg = "请求错误"
    if (error.response && error.response.data) {
      const data = error.response.data
      if (data.msg) msg = data.msg
      else if (data.message) msg = data.message
      else if (typeof data === 'string') msg = data
    } else if (error.message) {
      msg = error.message
    }
    noticeOpen(msg, 3)
    return error;
});

export default request;