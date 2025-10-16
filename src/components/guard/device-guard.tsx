import { FC, ReactNode, useEffect, useState, useCallback } from 'react';
import { useAuthStore } from '@/data/store/auth-store'; // 导入 Zustand store
import { Link, useLocation, useNavigate } from 'react-router';
import authApi from '@/data/api/modules/auth';

interface AuthGuardProps {
  children: ReactNode;
}

export const DeviceGuard: FC<AuthGuardProps> = (props) => {
  const { children } = props;
  const navigate = useNavigate();
  const location = useLocation();
  const [deviceType, setDeviceType] = useState<'mobile' | 'desktop'>('mobile');

  const getDeviceType = () => {
    const userAgent = navigator.userAgent;
    // 判断设备宽度是否小于 768px
    const isMoblieWidth = window.innerWidth < 768;

    // 判断为手机端还是桌面端
    // if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)) {
    //   setDeviceType('mobile');
    // } else
    if (isMoblieWidth) {
      setDeviceType('mobile');
    } else {
      setDeviceType('desktop');
    }
  };

  // 只在首次渲染时检查
  useEffect(() => {
    // 监听视口变化
    const handleResize = () => {
      getDeviceType();
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // if (deviceType === 'mobile') {
  //   return (
  //     <div className="text-[#fff] flex flex-col h-[300px] items-center justify-center h-full">
  //       <h3>This page is not available on mobile devices.</h3>
  //       <Link to="/" className="text-[#fff]">
  //         Back to Dashboard
  //       </Link>
  //     </div>
  //   );
  // }

  return (
    <>
      {deviceType === 'mobile' && <div className="text-[#fff] bg-[#000] flex flex-col h-[100vh] w-[100vw] fixed top-0 left-0 z-[1000] items-center justify-center">
        <h3>This page is not available on mobile devices.</h3>
        <Link to="/" className="text-[#fff]">
          Back to Dashboard
        </Link>
      </div>}
      {children}
    </>
  );
};
