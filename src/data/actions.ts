export type ActionPriority = 'high' | 'medium' | 'low'
export type ActionTiming = 'overdue' | 'today' | 'upcoming'

export type DashboardAction = {
  id: string
  title: string
  relatedTo: string
  context: string
  priority: ActionPriority
  timing: ActionTiming
  dueLabel: string
  owner: string
}

export const dashboardActions: DashboardAction[] = [
  {
    id: 'action-001',
    title: 'Contact Parent About Renewal',
    relatedTo: 'Alya Putri',
    context: 'Renewal due · attendance concern · schedule request open',
    priority: 'high',
    timing: 'overdue',
    dueLabel: 'Overdue 1d',
    owner: 'Sari',
  },
  {
    id: 'action-002',
    title: 'Arrange Replacement Lesson',
    relatedTo: 'Farah Aziz',
    context: 'Reported absence · replacement eligible',
    priority: 'medium',
    timing: 'today',
    dueLabel: 'Due today',
    owner: 'Sari',
  },
  {
    id: 'action-003',
    title: 'Contact Parent After Trial',
    relatedTo: 'Kevin Tan',
    context: 'Parent considering · chase due today',
    priority: 'high',
    timing: 'today',
    dueLabel: 'Due today',
    owner: 'Sari',
  },
  {
    id: 'action-004',
    title: 'Arrange Teacher Coverage',
    relatedTo: 'Saturday Teen B1',
    context: 'Teacher time off · session in 4 days',
    priority: 'high',
    timing: 'upcoming',
    dueLabel: 'Due in 2d',
    owner: 'Bayu',
  },
]