import React, { useMemo, useState, useEffect } from 'react'
import dayjs from 'dayjs'
import eventsData from '../data/events.json'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function groupEventsByDate(events) {
  const map = {}
  events.forEach(ev => {
    map[ev.date] = map[ev.date] || []
    map[ev.date].push(ev)
  })
  return map
}

export default function Calendar() {
  const [viewDate, setViewDate] = useState(dayjs())
  const [eventsByDate, setEventsByDate] = useState({})

  useEffect(() => {
    setEventsByDate(groupEventsByDate(eventsData))
  }, [])

  const startOfMonth = viewDate.startOf('month')
  const endOfMonth = viewDate.endOf('month')

  const daysGrid = useMemo(() => {
    const startWeekday = startOfMonth.day()
    const totalDays = endOfMonth.date()
    const cells = []
    for (let i = 0; i < startWeekday; i++) cells.push(null)
    for (let d = 1; d <= totalDays; d++) {
      cells.push(dayjs(startOfMonth).date(d))
    }
    while (cells.length % 7 !== 0) cells.push(null)
    const weeks = []
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7))
    }
    return weeks
  }, [viewDate])

  const today = dayjs().format('YYYY-MM-DD')
  const prevMonth = () => setViewDate(v => v.subtract(1, 'month'))
  const nextMonth = () => setViewDate(v => v.add(1, 'month'))

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold">{viewDate.format('MMMM YYYY')}</h2>
          <p className="text-sm text-gray-500">{viewDate.format('dddd, MMM D, YYYY')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200">Prev</button>
          <button onClick={nextMonth} className="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200">Next</button>
          <button onClick={() => setViewDate(dayjs())} className="px-3 py-1 rounded-md bg-indigo-600 text-white">Today</button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center mb-2">
        {WEEKDAYS.map(d => <div key={d} className="text-sm font-medium text-gray-600">{d}</div>)}
      </div>

      <div className="grid grid-rows-[repeat(6,auto)] gap-2">
        {daysGrid.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-2">
            {week.map((cell, ci) => {
              if (!cell) return <div key={ci} className="border rounded-lg p-2 bg-gray-50 h-28"></div>
              const dateKey = cell.format('YYYY-MM-DD')
              const events = eventsByDate[dateKey] || []
              const isToday = dateKey === today
              const inMonth = cell.month() === viewDate.month()
              return (
                <div key={ci} className={`border rounded-lg p-2 flex flex-col justify-between h-28 ${inMonth ? 'bg-white' : 'bg-gray-50'}`}>
                  <div className="flex justify-between items-start">
                    <div className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium ${isToday ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}>{cell.date()}</div>
                    {events.length > 0 && <div className="text-xs text-gray-500">{events.length} evt</div>}
                  </div>
                  <div className="mt-1 overflow-hidden">
                    {events.slice(0,3).map(ev => (
                      <div key={ev.id} className={`text-xs rounded px-1 py-0.5 mb-1 truncate ${ev.color}`} title={`${ev.title} • ${ev.time}`}>
                        {ev.time} {ev.title}
                      </div>
                    ))}
                    {events.length > 3 && <div className="text-xs text-gray-600">+{events.length-3} more</div>}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
