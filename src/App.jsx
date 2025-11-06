import React from 'react'
import Calendar from './components/Calendar'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-3xl font-bold mb-4">Calendar</h1>
        <Calendar />
      </div>
    </div>
  )
}