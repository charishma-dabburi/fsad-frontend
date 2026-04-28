import { useState } from 'react'
import toast from 'react-hot-toast'
import { applications as baseApplications, scholarships as baseScholarships } from '../data/mockData'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import InputField from '../components/ui/InputField'
import StatusBadge from '../components/ui/StatusBadge'

export default function AdminDashboardPage() {
  const [scholarships, setScholarships] = useState(baseScholarships)
  const [form, setForm] = useState({ title: '', amount: '', deadline: '' })
  const [applications, setApplications] = useState(baseApplications)

  const addScholarship = (e) => {
    e.preventDefault()
    if (!form.title || !form.amount || !form.deadline) return toast.error('Complete scholarship fields')
    setScholarships((prev) => [
      ...prev,
      {
        id: `sc-${Date.now()}`,
        title: form.title,
        amount: Number(form.amount),
        deadline: form.deadline,
        category: 'General',
        eligibility: 'Open',
        description: 'Newly added by admin',
      },
    ])
    setForm({ title: '', amount: '', deadline: '' })
    toast.success('Scholarship added')
  }

  const removeScholarship = (id) => {
    setScholarships((prev) => prev.filter((item) => item.id !== id))
    toast.success('Scholarship deleted')
  }

  const updateStatus = (id, status) => {
    setApplications((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)))
    toast.success('Application status updated')
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <AnalyticCard title="Total Users" value="1,256" />
        <AnalyticCard title="Applications" value={applications.length} />
        <AnalyticCard title="Funds Distributed" value="$328,000" />
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Manage Scholarships</h2>
        <form onSubmit={addScholarship} className="mt-4 grid gap-3 md:grid-cols-4">
          <InputField label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <InputField label="Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <InputField label="Deadline" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          <div className="self-end"><Button type="submit" className="w-full">Add Scholarship</Button></div>
        </form>
        <div className="mt-5 space-y-2">
          {scholarships.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
              <span>{item.title} - ${item.amount}</span>
              <Button variant="danger" onClick={() => removeScholarship(item.id)}>Delete</Button>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 text-xl font-semibold text-slate-800 dark:text-slate-100">Applications Management</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="p-2">Scholarship</th>
                <th className="p-2">Status</th>
                <th className="p-2">Update</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-2">{item.scholarshipTitle}</td>
                  <td className="p-2"><StatusBadge status={item.status} /></td>
                  <td className="p-2 space-x-2">
                    <Button variant="secondary" onClick={() => updateStatus(item.id, 'Approved')}>Approve</Button>
                    <Button variant="danger" onClick={() => updateStatus(item.id, 'Rejected')}>Reject</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function AnalyticCard({ title, value }) {
  return (
    <Card>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-brand-700 dark:text-brand-300">{value}</p>
    </Card>
  )
}
