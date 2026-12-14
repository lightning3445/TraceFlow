import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Issues from './pages/Issues'
import CreateIssue from './pages/CreateIssue'
import IssueDetails from './pages/IssueDetails'
import Settings from './pages/Settings'
import AdminLogin from './pages/AdminLogin'
import EmployeeLogin from './pages/EmployeeLogin'
import Welcome from './pages/Welcome'

import { IssuesProvider } from './context/IssuesContext'


const App = () => {
  return (
    <IssuesProvider>
      <BrowserRouter>

        <Routes>

          {/* Public Pages */}
          <Route path="/" element={<Welcome />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/employee/login" element={<EmployeeLogin />} />
          <Route path="/Logout" element={<Welcome />} />
          {/* Main Application Layout */}
          <Route
            element={
              <div className="min-h-screen w-full bg-slate-100 overflow-x-hidden">

                <Sidebar />

                <main className="w-full min-w-0 lg:ml-64 lg:w-auto">
                  <Topbar />
                  <Outlet />
                </main>

              </div>
            }
          >

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/issues" element={<Issues />} />
            <Route path="/create-issue" element={<CreateIssue />} />
            <Route path="/edit-issue/:id" element={<CreateIssue />} />
            <Route path="/issues/:id" element={<IssueDetails />} />
            <Route path="/settings" element={<Settings />} />

          </Route>

          {/* Page Not Found */}
          <Route
            path="*"
            element={<h1 className="p-8">Page not found</h1>}
          />

        </Routes>

      </BrowserRouter>
    </IssuesProvider>
  )
}

export default App
