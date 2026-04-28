export const scholarships = [
  {
    id: 'sc-101',
    title: 'National STEM Excellence Grant',
    category: 'STEM',
    amount: 5000,
    deadline: '2026-06-15',
    eligibility: 'Undergraduate students in STEM with GPA above 3.2',
    description:
      'Supports high-performing STEM students with tuition and project funding.',
  },
  {
    id: 'sc-102',
    title: 'Future Leaders Community Scholarship',
    category: 'Leadership',
    amount: 3000,
    deadline: '2026-05-20',
    eligibility: 'Students with leadership roles in community programs',
    description:
      'Recognizes students who contribute to social development and community leadership.',
  },
  {
    id: 'sc-103',
    title: 'Women in Engineering Award',
    category: 'Diversity',
    amount: 4500,
    deadline: '2026-07-10',
    eligibility: 'Female students enrolled in accredited engineering programs',
    description:
      'Encourages women in engineering through financial aid and mentorship opportunities.',
  },
  {
    id: 'sc-104',
    title: 'Merit Plus Global Scholarship',
    category: 'Merit',
    amount: 3500,
    deadline: '2026-05-05',
    eligibility: 'Students with GPA above 3.5 and proven extracurricular impact',
    description:
      'Provides merit-based aid to students showing academic and extracurricular excellence.',
  },
  {
    id: 'sc-105',
    title: 'Green Earth Sustainability Fund',
    category: 'Environment',
    amount: 2800,
    deadline: '2026-08-01',
    eligibility: 'Students working on environmental or sustainability initiatives',
    description:
      'Funds students creating measurable impact in sustainability and climate action.',
  },
  {
    id: 'sc-106',
    title: 'Healthcare Heroes Scholarship',
    category: 'Medical',
    amount: 4200,
    deadline: '2026-06-28',
    eligibility: 'Students in nursing, medicine, or public health pathways',
    description:
      'Assists future healthcare professionals with tuition and training costs.',
  },
]

export const student = {
  name: 'Aarav Sharma',
  email: 'aarav@student.edu',
  phone: '+1 555-0182',
  university: 'Metro State University',
  major: 'Computer Science',
  year: '3rd Year',
}

export const applications = [
  {
    id: 'ap-5001',
    scholarshipId: 'sc-101',
    scholarshipTitle: 'National STEM Excellence Grant',
    status: 'Approved',
    progress: 100,
    deadline: '2026-06-15',
  },
  {
    id: 'ap-5002',
    scholarshipId: 'sc-102',
    scholarshipTitle: 'Future Leaders Community Scholarship',
    status: 'Pending',
    progress: 65,
    deadline: '2026-05-20',
  },
  {
    id: 'ap-5003',
    scholarshipId: 'sc-104',
    scholarshipTitle: 'Merit Plus Global Scholarship',
    status: 'Rejected',
    progress: 100,
    deadline: '2026-05-05',
  },
]

export const notifications = [
  'Deadline in 3 days for Future Leaders Community Scholarship',
  'Document verification pending for Merit Plus Global Scholarship',
  'Profile update required before next application cycle',
]
