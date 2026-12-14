
import React, { useState } from 'react'
import { useIssues } from '../context/IssuesContext'
import { useNavigate } from 'react-router-dom'

const Issues = () => {
  const navigate = useNavigate()
  const { issues, deleteIssue } = useIssues()

  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch = issue.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesPriority =
      priorityFilter === 'All' || issue.priority === priorityFilter

    const matchesStatus =
      statusFilter === 'All' || issue.status === statusFilter

    return matchesSearch && matchesPriority && matchesStatus
  })

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-700'
      case 'High':
        return 'bg-orange-100 text-orange-700'
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-green-100 text-green-700'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-red-100 text-red-700'
      case 'In Progress':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-green-100 text-green-700'
    }
  }

  return (
    <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            All Issues
          </h1>

          <p className="text-sm sm:text-base text-slate-500 mt-2">
            Manage and track all reported bugs.
          </p>
        </div>

        <button
          onClick={() => navigate('/create-issue')}
          className="bg-blue-600 text-white px-4 sm:px-5 py-3 rounded-lg hover:bg-blue-700 w-full sm:w-auto"
        >
          + Create Issue
        </button>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">

        <input
          type="text"
          placeholder="Search issues..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full min-w-0 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="w-full min-w-0 border border-slate-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full min-w-0 border border-slate-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

      </div>

      {/* Issues Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4">Issue ID</th>
                <th className="p-4">Title</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
                <th className="p-4">Assignee</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr
                    key={issue.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="p-4 text-blue-600 font-medium whitespace-nowrap">
                      {issue.id}
                    </td>

                    <td className="p-4 font-medium text-slate-700">
                      {issue.title}
                      <br></br><button
                        onClick={() => navigate(`/issues/${issue.id}`)}
                        className="text-left text-green-400 hover:underline"
                      >
                        Open
                      </button>
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getPriorityColor(issue.priority)}`}>
                        {issue.priority}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(issue.status)}`}>
                        {issue.status}
                      </span>
                    </td>

                    <td className="p-4 text-slate-600">
                      {issue.assignee || 'Unassigned'}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <button
                        onClick={() => navigate(`/edit-issue/${issue.id}`)}
                        className="text-blue-600 hover:text-blue-800 font-medium mr-3"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteIssue(issue.id)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">
                    No issues found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  )
}

export default Issues
