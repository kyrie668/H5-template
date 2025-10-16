import { Outlet } from 'react-router-dom';
import BottomTabBar from '@/components/BottomTabBar';
import { useEffect } from 'react';
import authApi from '@/api/modules/auth';
import { AuthGuard } from '@/components/guard/auth-guard';

export default function AppLayout() {
  useEffect(() => {
    console.log(import.meta.env.VITE_APP_ENV);
    authApi.getCreatorDetail().then((res) => {
      console.log(res);
    });
  }, []);
  return (
    <div className="min-h-dvh pb-14">
      <Outlet />
      <BottomTabBar />
    </div>
  );
}
