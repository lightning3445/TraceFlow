
import React from 'react'
import { Link } from 'react-router-dom'
import {Shield,User} from 'lucide-react'

const Welcome = () => {
  return (
    <div className="min-h-screen bg-slate-800 flex items-center justify-center p-4">

      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-10">

        {/* Header */}
        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-white">
            Trace<span className="text-blue-500">Flow</span>
          </h1>

          <p className="text-slate-400 mt-3">
            Bug Tracking & Investigation Dashboard
          </p>

          <h2 className="text-2xl font-bold text-white mt-8">
            Welcome to TraceFlow
          </h2>

          <p className="text-slate-400 mt-2">
            Please select your account type to continue.
          </p>

        </div>

        {/* Login Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {/* Admin Login */}
          <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-slate-800 transition duration-300">

            <div className="w-16 h-16 mb-5 mx-auto flex items-center justify-center border-2 border-blue-700 rounded-2xl bg-blue-500/10 shadow-lg shadow-blue-500/20">
              <Shield className="w-9 h-9 text-blue-400 fill-blue-500" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Administrator
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Manage your workspace and issues.
            </p>

            <Link
              to="/admin/login"
              className="block mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-500 transition"
            >
              Admin Login
            </Link>

          </div>

          {/* Employee Login */}
          <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-8 text-center hover:border-green-500 hover:bg-slate-800 transition duration-300">

            <div className="w-16 h-16 mb-5 mx-auto flex items-center justify-center border-2 border-green-500 rounded-2xl bg-green-500/10 shadow-lg shadow-green-500/20">
              <User className="w-9 h-9 text-green-400 fill-green-500" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Employee
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Access your assigned work and issues.
            </p>

            <Link
              to="/employee/login"
              className="block mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-500 transition"
            >
              Employee Login
            </Link>

          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-500 mt-10">
          © 2026 TraceFlow. All rights reserved.
        </p>

      </div>
    </div>
  )
}

export default Welcome
