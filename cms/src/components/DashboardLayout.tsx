import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden w-full md:w-auto">
        <Header />
        <main className="flex-1 p-0 bg-white overflow-x-hidden overflow-y-auto text-gray-800">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
