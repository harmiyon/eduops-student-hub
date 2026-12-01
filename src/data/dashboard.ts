export type KpiTone = 'danger' | 'warning' | 'info' | 'neutral'

export type DashboardKpi = {
  id: string
  label: string
  value: number
  helper: string
  tone: KpiTone
}

export const dashboardKpis: DashboardKpi[] = [
  {
    id: 'overdue',
    label: 'Overdue Actions',
    value: 6,
    helper: 'Needs immediate attention',
    tone: 'danger',
  },
  {
    id: 'due-today',
    label: 'Due Today',
    value: 5,
    helper: 'Actions due today',
    tone: 'warning',
  },
  {
    id: 'parent-requests',
    label: 'Pending Parent Requests',
    value: 8,
    helper: 'Open or waiting',
    tone: 'info',
  },
  {
    id: 'at-risk',
    label: 'At-Risk Students',
    value: 4,
    helper: 'Medium or high risk',
    tone: 'warning',
  },
  {
    id: 'renewals',
    label: 'Renewals Due Within 4 Weeks',
    value: 7,
    helper: 'Requires renewal review',
    tone: 'neutral',
  },
]