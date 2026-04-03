import axios from 'axios';
// 导入正确的拦截器类型 + 配置类型
import type { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { message } from 'antd';


const service = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000, 
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
});

// 请求拦截
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers!.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    message.error('请求参数错误');
    return Promise.reject(error);
  }
);

// 响应拦截
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data;
    if (res.code !== 200) {
      message.error(res.message || '请求失败');
      if (res.code === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      return Promise.reject(res);
    }
    return res.data;
  },
  (error) => {
    message.error('网络异常，请稍后重试');
    return Promise.reject(error);
  }
);

export const request = {
  get: (url: string, params?: any) => service.get(url, { params }),
  post: (url: string, data?: any) => service.post(url, data),
  put: (url: string, data?: any) => service.put(url, data),
  delete: (url: string, params?: any) => service.delete(url, { params })
};

export default service;