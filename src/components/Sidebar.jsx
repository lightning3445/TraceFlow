import React from 'react'
import { NavLink } from 'react-router-dom'
import {LogOut,Settings,LayoutDashboard,Bug} from 'lucide-react'

const Sidebar = () => {
  const menuItems=[
    {name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard color="white" /> },
    {name : 'All issues', path: '/issues', icon: <Bug color='orange'/>},
    {name : 'Settings', path: '/settings', icon: <Settings color='gray' strokeWidth={2}/>},
    {name : 'Logout', path: '/Logout', icon: <LogOut color='red'/>}
  ]
  return (
    <aside className="w-full lg:w-64 h-auto lg:h-screen lg:fixed lg:top-0 lg:left-0 bg-slate-900 text-white p-4 lg:p-6 shrink-0 overflow-y-auto">
      <h1 className="text-2xl font-bold mb-10 text-center">
        Trace<span className="text-blue-400">Flow</span>
      </h1>

    <nav className="flex flex-wrap gap-5 lg:flex-col">
        {menuItems.map((item)=>(
        <NavLink
          key={item.name}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar