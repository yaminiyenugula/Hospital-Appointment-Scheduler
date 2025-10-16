'use client'

import { useState } from 'react'
import { format, startOfWeek, addDays, isSameDay, addWeeks, subWeeks } from 'date-fns'

interface Appointment {
  id: string
  date: Date
  time: string
  patient: string
  doctor: string
  reason: string
}

export default function SchedulePage() {
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      date: new Date(),
      time: '10:00',
      patient: 'John Doe',
      doctor: 'Dr. Smith',
      reason: 'Check-up'
    },
    {
      id: '2',
      date: addDays(new Date(), 1),
      time: '14:30',
      patient: 'Jane Smith',
      doctor: 'Dr. Johnson',
      reason: 'Consultation'
    }
  ])
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [newAppointment, setNewAppointment] = useState({
    time: '',
    patient: '',
    doctor: '',
    reason: ''
  })

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 }) // Monday start
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const getAppointmentsForDate = (date: Date) => {
    return appointments.filter(apt => isSameDay(apt.date, date))
  }

  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
    setShowForm(true)
  }

  const handleSubmitAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedDate && newAppointment.time && newAppointment.patient && newAppointment.doctor) {
      const appointment: Appointment = {
        id: Date.now().toString(),
        date: selectedDate,
        time: newAppointment.time,
        patient: newAppointment.patient,
        doctor: newAppointment.doctor,
        reason: newAppointment.reason
      }
      setAppointments([...appointments, appointment])
      setNewAppointment({ time: '', patient: '', doctor: '', reason: '' })
      setShowForm(false)
      setSelectedDate(null)
    }
  }

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(apt => apt.id !== id))
  }

  return (
    <div className="container-fluid min-vh-100 bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold text-primary mb-3">
                <svg className="bi bi-calendar-week me-3" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1zm-3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1zm-5 3a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/>
                  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                </svg>
                Hospital Appointment Scheduler
              </h1>
              <p className="lead text-muted">Manage your weekly appointments efficiently</p>
            </div>

            {/* Week Navigation */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <button
                onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
                className="btn btn-outline-primary rounded-pill px-4"
              >
                <svg className="bi bi-chevron-left me-2" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
                Previous Week
              </button>
              <h2 className="h4 fw-bold text-primary mb-0">
                {format(weekStart, 'MMMM yyyy')}
              </h2>
              <button
                onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
                className="btn btn-outline-primary rounded-pill px-4"
              >
                Next Week
                <svg className="bi bi-chevron-right ms-2" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="row g-3 mb-5">
              {weekDays.map((day, index) => (
                <div key={index} className="col-12 col-md-6 col-lg">
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-header bg-primary text-white text-center py-3">
                      <h5 className="card-title mb-0 fw-bold">
                        {format(day, 'EEE')}
                      </h5>
                      <small className="text-primary-50">{format(day, 'dd/MM')}</small>
                    </div>
                    <div className="card-body d-flex flex-column" style={{minHeight: '250px'}}>
                      <div className="flex-grow-1">
                        {getAppointmentsForDate(day).map(apt => (
                          <div key={apt.id} className="alert alert-info py-2 px-3 mb-2 rounded-3">
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="flex-grow-1">
                                <div className="fw-bold text-primary">{apt.time}</div>
                                <div className="small fw-semibold">{apt.patient}</div>
                                <div className="small text-muted">{apt.doctor}</div>
                                {apt.reason && <div className="small text-muted">{apt.reason}</div>}
                              </div>
                              <button
                                onClick={() => deleteAppointment(apt.id)}
                                className="btn btn-sm btn-outline-danger rounded-pill ms-2"
                                title="Delete appointment"
                              >
                                <svg className="bi bi-trash" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                                  <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                                </svg>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => handleDateClick(day)}
                        className="btn btn-outline-primary btn-sm rounded-pill mt-auto"
                      >
                        <svg className="bi bi-plus-circle me-1" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                          <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                        </svg>
                        Add Appointment
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Form Modal */}
      {showForm && selectedDate && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold">
                  <svg className="bi bi-calendar-plus me-2" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 7a.5.5 0 0 1 .5.5V9H10a.5.5 0 0 1 0 1H8.5v1.5a.5.5 0 0 1-1 0V10H6a.5.5 0 0 1 0-1h1.5V7.5A.5.5 0 0 1 8 7z"/>
                    <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                  </svg>
                  Add Appointment for {format(selectedDate, 'EEEE, MMMM dd')}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowForm(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmitAppointment}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label fw-semibold">Time</label>
                      <input
                        type="time"
                        value={newAppointment.time}
                        onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
                        className="form-control form-control-lg"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Patient Name</label>
                      <input
                        type="text"
                        value={newAppointment.patient}
                        onChange={(e) => setNewAppointment({...newAppointment, patient: e.target.value})}
                        className="form-control form-control-lg"
                        placeholder="Enter patient name"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Doctor</label>
                      <input
                        type="text"
                        value={newAppointment.doctor}
                        onChange={(e) => setNewAppointment({...newAppointment, doctor: e.target.value})}
                        className="form-control form-control-lg"
                        placeholder="Enter doctor name"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Reason</label>
                      <input
                        type="text"
                        value={newAppointment.reason}
                        onChange={(e) => setNewAppointment({...newAppointment, reason: e.target.value})}
                        className="form-control form-control-lg"
                        placeholder="Enter appointment reason"
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-pill px-4"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill px-4"
                  >
                    <svg className="bi bi-check-circle me-2" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                    </svg>
                    Add Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
