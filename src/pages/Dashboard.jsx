
import React from 'react'
import { useIssues } from '../context/IssuesContext'

const Dashboard = () => {

  const { issues } = useIssues()

  const totalIssues = issues.length

  const openIssues = issues.filter(
    (issue) => issue.status === 'Open'
  ).length

  const inProgressIssues = issues.filter(
    (issue) => issue.status === 'In Progress'
  ).length

  const resolvedIssues = issues.filter(
    (issue) => issue.status === 'Resolved'
  ).length

  const stats = [
    { title: 'Total Issues', value: totalIssues, color: 'text-blue-600' },
    { title: 'Open Issues', value: openIssues, color: 'text-orange-500' },
    { title: 'In Progress', value: inProgressIssues, color: 'text-purple-600' },
    { title: 'Resolved', value: resolvedIssues, color: 'text-green-600' },
  ]

  return (
    <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">

      {/* Dashboard Heading */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Welcome back! Here's what's happening with your projects.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200 min-w-0"
          >
            <p className="text-slate-500 text-sm">
              {item.title}
            </p>

            <h3 className={`text-2xl sm:text-3xl font-bold mt-3 ${item.color}`}>
              {item.value}
            </h3>
          </div>
        ))}

      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 mt-6 sm:mt-8">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-800">
          Recent Activity
        </h3>

        <p className="text-sm sm:text-base text-slate-500 mt-3">
          Your recent bug reports will appear here.
        </p>
      </div>

    </div>
  )
}

export default Dashboard
