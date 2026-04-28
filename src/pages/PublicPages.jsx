import { Link, useNavigate } from 'react-router-dom'
import { AcademicCapIcon, CheckBadgeIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import InputField from '../components/ui/InputField'

export function LandingPage() {
  return (
    <div className="min-h-screen px-6 py-10">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold text-brand-700 dark:text-brand-300">ScholarTrack</h1>
        <div className="space-x-2">
          <Link to="/login"><Button variant="ghost">Login</Button></Link>
          <Link to="/register"><Button>Register</Button></Link>
        </div>
      </header>

      <section className="mx-auto mt-16 max-w-6xl rounded-3xl bg-gradient-to-r from-brand-500 to-brand-700 p-10 text-white shadow-soft">
        <h2 className="text-4xl font-bold md:text-5xl">Find Your Perfect Scholarship</h2>
        <p className="mt-4 max-w-xl text-blue-100">
          Discover opportunities, submit applications, and track your financial aid journey in one modern platform.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/scholarships"><Button className="bg-white !text-brand-700 hover:bg-blue-50">Explore Scholarships</Button></Link>
          <Link to="/login"><Button variant="secondary">Login</Button></Link>
          <Link to="/register"><Button variant="secondary">Register</Button></Link>
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-4">
        {[
          { icon: MagnifyingGlassIcon, title: 'Search', text: 'Find scholarships by category, eligibility, and deadlines.' },
          { icon: AcademicCapIcon, title: 'Apply', text: 'Submit scholarship applications with a streamlined process.' },
          { icon: CheckBadgeIcon, title: 'Track', text: 'Monitor every stage of your scholarship applications.' },
          { icon: AcademicCapIcon, title: 'Manage', text: 'Update profile, documents, and aid preferences easily.' },
        ].map((feature) => (
          <Card key={feature.title}>
            <feature.icon className="h-7 w-7 text-brand-600" />
            <h3 className="mt-3 font-semibold text-slate-800 dark:text-slate-100">{feature.title}</h3>
            <p className="mt-2 text-sm">{feature.text}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return toast.error('Please complete all fields')
    toast.success('Logged in successfully')
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Student Login</h2>
        <p className="mt-1 text-sm text-slate-500">Access your scholarship dashboard.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <InputField label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <Button type="submit" className="w-full">Login</Button>
        </form>
      </Card>
    </div>
  )
}

export function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', details: '' })
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password || !form.details) return toast.error('Fill all fields')
    toast.success('Registration complete')
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Create Student Account</h2>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <InputField label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <InputField label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <InputField label="Student Details" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} placeholder="University, major, year..." required />
          <Button type="submit">Register</Button>
        </form>
      </Card>
    </div>
  )
}
