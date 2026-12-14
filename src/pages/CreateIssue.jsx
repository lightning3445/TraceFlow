
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useIssues } from '../context/IssuesContext'

const CreateIssue = () => {

  const { id } = useParams()
  const navigate = useNavigate()
  const { addIssue, issues, updateIssue } = useIssues()

  const selectedIssue = issues.find((issue) => issue.id === id)

  const [formData, setFormData] = useState(() => {
    if (selectedIssue) {
      return selectedIssue
    }

    return {
      title: '',
      description: '',
      priority: 'Medium',
      status: 'Open',
      assignee: ''
    }
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (id) {
      updateIssue({
        ...formData,
        id: id
      })
    } else {
      addIssue(formData)
    }

    navigate('/issues')
  }

  return (
    <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          {id ? 'Edit Issue' : 'Create New Issue'}
        </h1>

        <p className="text-sm sm:text-base text-slate-500 mt-2 mb-6 sm:mb-8">
          Report a bug and provide the necessary details.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl border border-slate-200 space-y-5 sm:space-y-6"
        >

          <div>
            <label className="block mb-2 font-medium">Issue Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter issue title"
              required
              className="w-full min-w-0 border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the bug..."
              required
              rows="4"
              className="w-full min-w-0 border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

            <div>
              <label className="block mb-2 font-medium">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg p-3 bg-white"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg p-3 bg-white"
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </div>

          </div>

          <div>
            <label className="block mb-2 font-medium">Assignee</label>
            <input
              type="text"
              name="assignee"
              value={formData.assignee}
              onChange={handleChange}
              placeholder="Enter developer name"
              required
              className="w-full min-w-0 border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={() => navigate('/issues')}
              className="w-full sm:w-auto px-5 py-3 rounded-lg border border-slate-300 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              {id ? 'Save Changes' : 'Create Issue'}
            </button>

          </div>

        </form>

      </div>
    </div>
  )
}

export default CreateIssue
