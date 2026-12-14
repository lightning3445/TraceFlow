
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {User} from 'lucide-react'

const EmployeeLogin = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Temporary employee credentials
    const employeeEmail = 'employee@traceflow.com'
    const employeePassword = 'employee123'

    if (email === employeeEmail && password === employeePassword) {

      sessionStorage.setItem('employeeAuthenticated', 'true')

      navigate('/dashboard')

    } else {
      setError('Invalid email or password. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl">

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto flex items-center justify-center border-2 border-green-500 rounded-2xl bg-green-500/10 shadow-lg shadow-green-500/20">
            <User className="w-9 h-9 text-green-400 fill-green-500" />
          </div>
        

          <h2 className="text-2xl font-bold text-white mt-4">
            Employee Login
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Employee Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="employee@example.com"
              required
              className="w-full text-white border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full border text-white border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Sign In as Employee
          </button>

        </form>

        <div className="text-center mt-6 text-sm text-slate-500">
          Administrator?
          <Link to="/admin/login" className="text-blue-600 font-semibold ml-1 hover:underline">
            Admin Login
          </Link>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full mt-4 text-sm text-slate-500 hover:text-green-600"
        >
          ← Back to Welcome
        </button>

      </div>
    </div>
  )
}

export default EmployeeLogin
