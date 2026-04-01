import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function AppLayout() {
  return (
    <div
      className="flex w-full min-h-dvh"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Sidebar / top bar */}
      <Sidebar />

      {/* Page content — offset for mobile top bar */}
      <div
        className="flex flex-col flex-1 lg:pt-0 pt-14"
        style={{ minWidth: 0 }}
      >
        <Outlet />
      </div>
    </div>
  )
}
