import authApi from './modules/auth';

// 定义响应数据的接口
export interface ApiResponse<T = any, P = any> {
  code?: number;
  data: T;
  message?: string;
  [property: string]: any;
}

// 定义API接口
export interface Api {
  auth: typeof authApi;
}

// 统一导出所有 API
const api: Api = {
  auth: authApi,
};

export default api;
