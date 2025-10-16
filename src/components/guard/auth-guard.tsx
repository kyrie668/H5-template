import { FC, ReactNode, useEffect, useState, useCallback } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { useLocation, useNavigate } from 'react-router-dom';

interface AuthGuardProps {
  children: ReactNode;
}

export const AuthGuard: FC<AuthGuardProps> = (props) => {
  const { children } = props;
  const navigate = useNavigate();
  const { isAuthenticated, userInfo } = useAuthStore(); // 从 Zustand 获取认证状态
  const [checked, setChecked] = useState<boolean>(false);
  const location = useLocation();
  const whitelist = ['/', '/login'];

  const check = useCallback(() => {
    const authed = isAuthenticated || Boolean(userInfo?.token);
    if (!authed) {
      // 放行白名单
      if (whitelist.includes(location.pathname)) {
        setChecked(true);
        return;
      }
      const returnTo = encodeURIComponent(location.pathname + location.search);
      navigate(`/login?returnTo=${returnTo}`, { replace: true });
      return;
    }

    setChecked(true);
  }, [isAuthenticated, userInfo, location.pathname, location.search, navigate]);

  useEffect(() => {
    check();
  }, [check]);

  if (!checked) {
    return null;
  }

  return <>{children}</>; // 如果已认证，返回子组件
};
