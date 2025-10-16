/**
 * 环境配置工具函数
 */

// 环境类型
export type EnvType = 'development' | 'staging' | 'production';

// 环境配置接口
export interface EnvConfig {
  apiBaseUrl: string;
  wsBaseUrl: string;
  sseBaseUrl: string;
  useProxy: boolean;
  isDev: boolean;
  isStaging: boolean;
  isProd: boolean;
  isSimpleRouter: boolean;
}

/**
 * 获取当前环境类型
 */
export const getEnvType = (): EnvType => {
  // 允许缺省与任意字符串，回退 development
  const env = (import.meta.env?.VITE_APP_ENV as EnvType) || 'development';
  return env;
};

/**
 * 获取环境配置
 */
export const getEnvConfig = (): EnvConfig => {
  const env = getEnvType();

  return {
    apiBaseUrl: (import.meta.env?.VITE_API_BASE_URL as string) || 'https://api-uat.goviralt.ai',
    wsBaseUrl: (import.meta.env?.VITE_WS_BASE_URL as string) || 'wss://api.goviralt.ai',
    sseBaseUrl: (import.meta.env?.VITE_SSE_BASE_URL as string) || 'http://localhost:3008',
    useProxy: import.meta.env?.VITE_USE_PROXY === 'true',
    isDev: env === 'development',
    isStaging: env === 'staging',
    isProd: env === 'production',
    isSimpleRouter: import.meta.env?.VITE_SIMPLE_ROUTER === 'true',
  };
};

/**
 * 获取API基础URL
 */
export const getApiBaseUrl = (withPrefix = true): string => {
  const config = getEnvConfig();
  // 如果启用代理模式，使用 /api 前缀
  if (config.useProxy && withPrefix) {
    return '/api';
  }
  // 部分接口不以/api为前缀，所以需要单独处理
  if(!withPrefix) {
    return config.apiBaseUrl;
  }
  // 否则使用完整的API地址
  return `${config.apiBaseUrl}/api`;
};

/**
 * 获取WebSocket基础URL
 */
export const getWsBaseUrl = (): string => {
  const config = getEnvConfig();
  if (config.useProxy) {
    return '/ws';
  }
  return config.wsBaseUrl;
};

/**
 * 获取SSE基础URL
 */
export const getSseBaseUrl = (): string => {
  const config = getEnvConfig();
  if (config.useProxy) {
    return '/sse';
  }
  return config.sseBaseUrl;
};

/**
 * 获取当前是否为简易路由环境
 */
export const getIsSimpleRouter = (): boolean => {
  const config = getEnvConfig();
  return config.isSimpleRouter ;
};


/**
 * 是否为开发环境
 */
export const isDevelopment = (): boolean => {
  return getEnvConfig().isDev;
};

/**
 * 是否为测试环境
 */
export const isStaging = (): boolean => {
  return getEnvConfig().isStaging;
};

/**
 * 是否为生产环境
 */
export const isProduction = (): boolean => {
  return getEnvConfig().isProd;
};

// 导出环境配置实例
export const envConfig = getEnvConfig();

// 控制台输出当前环境信息（仅开发环境）
if (isDevelopment()) {
  console.log('🚀 当前环境配置:', {
    环境: getEnvType(),
    API地址: getApiBaseUrl(),
    WebSocket地址: getWsBaseUrl(),
    SSE地址: getSseBaseUrl(),
    启用代理: envConfig.useProxy,
  });
}
