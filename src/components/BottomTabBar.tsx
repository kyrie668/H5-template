import { NavLink } from 'react-router-dom'
import { Home, Tag, User } from 'lucide-react'

export default function BottomTabBar() {
  const base =
    'tap-area flex-1 flex flex-col items-center justify-center text-xs text-muted-foreground'
  const active = 'text-primary'

  const getClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${base} ${active}` : base

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-14 bg-card/80 backdrop-blur border-t border-border">
      <div className="mx-auto h-full max-w-screen-md grid grid-cols-3">
        <NavLink to="/" className={getClass} aria-label="首页">
          <Home className="size-5" />
          <span className="mt-1">首页</span>
        </NavLink>
        <NavLink to="/nft" className={getClass} aria-label="NFT">
          <Tag className="size-5" />
          <span className="mt-1">NFT</span>
        </NavLink>
        <NavLink to="/profile" className={getClass} aria-label="我的">
          <User className="size-5" />
          <span className="mt-1">我的</span>
        </NavLink>
      </div>
    </nav>
  )
}
