import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { applications, notifications, scholarships, student } from '../data/mockData'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import InputField from '../components/ui/InputField'
import StatusBadge from '../components/ui/StatusBadge'
import SkeletonCard from '../components/ui/SkeletonCard'

export function StudentDashboardPage() {
  const approved = applications.filter((a) => a.status === 'Approved').length
  const pending = applications.filter((a) => a.status === 'Pending').length
  const rejected = applications.filter((a) => a.status === 'Rejected').length

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Welcome back, {student.name}</h2>
        <p className="mt-2 text-sm text-slate-500">Track opportunities and manage your scholarship journey.</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <OverviewCard title="Total Scholarships Available" value={scholarships.length} />
        <OverviewCard title="Applications Submitted" value={applications.length} />
        <OverviewCard title="Approved / Pending / Rejected" value={`${approved}/${pending}/${rejected}`} />
        <OverviewCard title="Upcoming Deadlines" value={2} />
      </div>
      <Card>
        <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">Notifications</h3>
        <ul className="space-y-2 text-sm">
          {notifications.map((item) => (
            <li key={item} className="rounded-lg bg-blue-50 p-3 dark:bg-slate-800">{item}</li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

function OverviewCard({ title, value }) {
  return (
    <Card>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-3 text-2xl font-bold text-brand-700 dark:text-brand-300">{value}</p>
    </Card>
  )
}

export function ScholarshipsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [eligibility, setEligibility] = useState('')
  const [deadline, setDeadline] = useState('')
  const [page, setPage] = useState(1)
  const [loading] = useState(false)
  const pageSize = 3

  const filtered = useMemo(
    () =>
      scholarships.filter((s) => {
        const queryMatch = s.title.toLowerCase().includes(query.toLowerCase())
        const categoryMatch = category ? s.category === category : true
        const eligibilityMatch = eligibility
          ? s.eligibility.toLowerCase().includes(eligibility.toLowerCase())
          : true
        const deadlineMatch = deadline ? s.deadline <= deadline : true
        return queryMatch && categoryMatch && eligibilityMatch && deadlineMatch
      }),
    [query, category, eligibility, deadline],
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="space-y-5">
      <Card className="grid gap-3 md:grid-cols-4">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search scholarships..." className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
          <option value="">All Categories</option>
          {[...new Set(scholarships.map((s) => s.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input value={eligibility} onChange={(e) => setEligibility(e.target.value)} placeholder="Eligibility keyword" className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" />
        <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" />
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => <SkeletonCard key={idx} />)
          : paged.map((item) => (
              <Card key={item.id}>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{item.title}</h3>
                <p className="mt-2 text-sm">Amount: ${item.amount.toLocaleString()}</p>
                <p className="mt-1 text-sm">Deadline: {item.deadline}</p>
                <div className="mt-4 flex gap-2">
                  <Link to={`/scholarships/${item.id}`}><Button>Details</Button></Link>
                  <Button variant="secondary" onClick={() => toast.success('Application started')}>Apply</Button>
                </div>
              </Card>
            ))}
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</Button>
        <span className="text-sm">Page {page} / {pageCount}</span>
        <Button variant="ghost" disabled={page === pageCount} onClick={() => setPage((p) => p + 1)}>Next</Button>
      </div>
    </div>
  )
}

export function ScholarshipDetailsPage() {
  const { id } = useParams()
  const scholarship = scholarships.find((item) => item.id === id)
  if (!scholarship) return <Card>Scholarship not found.</Card>

  return (
    <Card className="max-w-3xl">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{scholarship.title}</h2>
      <p className="mt-3 text-sm text-slate-500">Category: {scholarship.category}</p>
      <p className="mt-2">Amount: ${scholarship.amount.toLocaleString()}</p>
      <p className="mt-2">Eligibility: {scholarship.eligibility}</p>
      <p className="mt-2">Deadline: {scholarship.deadline}</p>
      <p className="mt-4">{scholarship.description}</p>
      <div className="mt-6 flex gap-2">
        <Button onClick={() => toast.success('Application submitted')}>Apply</Button>
        <Button variant="secondary" onClick={() => toast.success('Bookmarked')}>Save</Button>
      </div>
    </Card>
  )
}

export function ApplicationTrackingPage() {
  return (
    <Card>
      <h2 className="mb-5 text-2xl font-bold text-slate-800 dark:text-slate-100">Application Tracking</h2>
      <div className="space-y-4">
        {applications.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-slate-800 dark:text-slate-100">{item.scholarshipTitle}</p>
              <StatusBadge status={item.status} />
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700">
              <div style={{ width: `${item.progress}%` }} className="h-2 rounded-full bg-brand-500 transition-all" />
            </div>
            <p className="mt-2 text-xs text-slate-500">Deadline reminder: {item.deadline}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export function ProfilePage() {
  const [form, setForm] = useState(student)
  return (
    <Card className="max-w-3xl">
      <h2 className="mb-4 text-2xl font-bold text-slate-800 dark:text-slate-100">Student Profile</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(form).map(([key, value]) => (
          <InputField key={key} label={key[0].toUpperCase() + key.slice(1)} value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-dashed border-slate-300 p-4 text-sm dark:border-slate-700">
        Upload Documents (UI only): Transcript, ID proof, Recommendation letter
      </div>
      <Button className="mt-4" onClick={() => toast.success('Profile changes saved')}>Save Changes</Button>
    </Card>
  )
}
