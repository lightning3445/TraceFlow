
import React, { useState, useEffect } from 'react'

const Settings = () => {
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('traceflow-profile')

    return savedProfile
      ? JSON.parse(savedProfile)
      : { name: '', email: '' }
  })

  const [notifications, setNotifications] = useState(() => {
    const savedNotifications = localStorage.getItem('traceflow-notifications')

    return savedNotifications === null
      ? true
      : JSON.parse(savedNotifications)
  })

  const [message, setMessage] = useState('')

  useEffect(() => {
    localStorage.setItem(
      'traceflow-notifications',
      JSON.stringify(notifications)
    )
  }, [notifications])

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = (e) => {
  e.preventDefault()

  localStorage.setItem('traceflow-profile', JSON.stringify(profile))

  window.dispatchEvent(new Event('traceflow-profile-updated'))

  setMessage('Profile settings saved successfully!')
}

  return (
    <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Settings
        </h1>
        <p className="text-slate-500 mt-2">
          Manage your workspace preferences.
        </p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 mb-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-5">
          Profile Settings
        </h2>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Display Name
            </label>

            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            Save Profile
          </button>

          {message && (
            <p className="text-sm text-green-600">{message}</p>
          )}
        </form>
      </div>

      {/* Notification Settings */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-3">
          Notifications
        </h2>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-slate-700">
              Enable Notifications
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Manage your workspace notification preference.
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-blue-600 cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}

export default Settings
