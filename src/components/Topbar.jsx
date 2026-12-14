import React, { useState, useEffect } from 'react'

const Topbar = () => {

  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('traceflow-profile')

    return savedProfile
      ? JSON.parse(savedProfile)
      : { name: 'Dhruv', email: '' }
  })

  useEffect(() => {
    const updateProfile = () => {
      const savedProfile = localStorage.getItem('traceflow-profile')

      if (savedProfile) {
        setProfile(JSON.parse(savedProfile))
      }
    }

    window.addEventListener('traceflow-profile-updated', updateProfile)

    return () => {
      window.removeEventListener('traceflow-profile-updated', updateProfile)
    }
  }, [])
  return (
    <header className="min-h-20 bg-white border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4">
      {/* Workspace Information */}
      <div className="min-w-0">
        <h2 className="text-lg font-semibold text-slate-800">
          My Workspace
        </h2>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5">

        <input
          type="text"
          placeholder="Search anything..."
          className="min-w-0 w-full sm:w-40 md:w-52 lg:w-64 px-3 sm:px-4 py-2 bg-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />

        <button className="text-xl shrink-0">
          🔔
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
            D
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {profile.name || 'Dhruv'}
            </p>
            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>

      </div>

    </header>
  )
}

export default Topbar
