import { MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import Button from './components/ui/Button'
import { useDarkMode } from './hooks/useDarkMode'
import AdminDashboardPage from './pages/AdminDashboardPage'
import { LandingPage, LoginPage, RegisterPage } from './pages/PublicPages'
import {
  ApplicationTrackingPage,
  ProfilePage,
  ScholarshipDetailsPage,
  ScholarshipsPage,
  StudentDashboardPage,
} from './pages/StudentPages'

const studentLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/scholarships', label: 'Scholarships' },
  { to: '/applications', label: 'Applications' },
  { to: '/profile', label: 'Profile' },
]

const adminLinks = [
  { to: '/admin', label: 'Manage Scholarships' },
  { to: '/admin', label: 'Applications' },
  { to: '/admin', label: 'Users' },
]

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <Button variant="ghost" onClick={() => setDarkMode((prev) => !prev)}>
      <span className="flex items-center gap-2">
        {darkMode ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
        {darkMode ? 'Light' : 'Dark'}
      </span>
    </Button>
  )
}

export default function App() {
  const { darkMode, setDarkMode } = useDarkMode()

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/dashboard"
          element={
            <AppShell
              title="Student"
              links={studentLinks}
              rightAction={<ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            >
              <StudentDashboardPage />
            </AppShell>
          }
        />
        <Route
          path="/scholarships"
          element={
            <AppShell
              title="Student"
              links={studentLinks}
              rightAction={<ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            >
              <ScholarshipsPage />
            </AppShell>
          }
        />
        <Route
          path="/scholarships/:id"
          element={
            <AppShell
              title="Student"
              links={studentLinks}
              rightAction={<ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            >
              <ScholarshipDetailsPage />
            </AppShell>
          }
        />
        <Route
          path="/applications"
          element={
            <AppShell
              title="Student"
              links={studentLinks}
              rightAction={<ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            >
              <ApplicationTrackingPage />
            </AppShell>
          }
        />
        <Route
          path="/profile"
          element={
            <AppShell
              title="Student"
              links={studentLinks}
              rightAction={<ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            >
              <ProfilePage />
            </AppShell>
          }
        />
        <Route
          path="/admin"
          element={
            <AppShell
              title="Admin"
              links={adminLinks}
              rightAction={<ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            >
              <AdminDashboardPage />
            </AppShell>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
