
import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useIssues } from '../context/IssuesContext'

const IssueDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { issues } = useIssues()

  const issue = issues.find((issue) => issue.id === id)

  if (!issue) {
    return (
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <h1 className="text-xl sm:text-2xl font-bold">
          Issue not found
        </h1>

        <button
          onClick={() => navigate('/issues')}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Issues
        </button>
      </div>
    )
  }

  return (
    <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">

      <button
        onClick={() => navigate('/issues')}
        className="text-blue-600 hover:underline mb-5 sm:mb-6"
      >
        ← Back to Issues
      </button>

      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 lg:p-8">

        <p className="text-sm text-blue-600 font-semibold">
          {issue.id}
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2 break-words">
          {issue.title}
        </h1>

        <div className="mt-4 sm:mt-6">
          <h2 className="text-base sm:text-lg font-semibold text-slate-800">
            Description
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mt-2 whitespace-pre-wrap break-words">
            {issue.description || 'No description provided.'}
          </p>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-500">Priority</p>
            <p className="font-semibold text-slate-800 mt-1">
              {issue.priority}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-500">Status</p>
            <p className="font-semibold text-slate-800 mt-1">
              {issue.status}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4 sm:col-span-2">
            <p className="text-sm text-slate-500">Assignee</p>
            <p className="font-semibold text-slate-800 mt-1 break-words">
              {issue.assignee || 'Unassigned'}
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default IssueDetails
