import React, { createContext, useContext, useState, useEffect } from 'react'
import { issues as initialIssues } from '../data/issues'

const IssuesContext = createContext()

export const IssuesProvider = ({ children }) => {
  const [issues, setIssues] = useState(()=>{
    const savedIssues = localStorage.getItem('traceflow-issues')
    return savedIssues ? JSON.parse(savedIssues) : initialIssues
  })

  useEffect(()=>{
    localStorage.setItem('traceflow-issues', JSON.stringify(issues))
  },[issues])

  const addIssue = (newIssue) => {
    const issue = {
      ...newIssue,
      id: `TF-${Date.now()}`,
    }

    setIssues((previousIssues) => [issue, ...previousIssues])
  }

  const deleteIssue = (id) => {
    setIssues((previousIssues)=>
      previousIssues.filter((issue) => issue.id !==id)// this means keep issue whose id not equal to issue id
    )
  }

  const updateIssue = (updateIssue) => {
    setIssues((previousIssues) => 
      previousIssues.map((issue) =>
        issue.id === updateIssue.id ? updateIssue : issue
      )
    )
  }

  return (
    <IssuesContext.Provider value={{ issues, addIssue, deleteIssue, updateIssue }}>
      {children}
    </IssuesContext.Provider>
  )
}

export const useIssues = () => {
  return useContext(IssuesContext)
}

// `TF-${Date.now()}` this is used to set the date to unique issue