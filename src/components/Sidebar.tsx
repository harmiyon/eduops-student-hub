const navigationItems = [
  'Dashboard',
  'Trials & Enrolment',
  'Students',
  'Parent Support',
  'Classes & Teachers',
  'Attendance & Replacements',
  'Retention',
  'Tasks & Follow-Ups',
  'Reports',
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">E</div>

        <div>
          <strong>EduOps</strong>
          <span>Student Operations</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navigationItems.map((item, index) => (
          <button
            key={item}
            type="button"
            className={`nav-item ${index === 0 ? 'active' : ''}`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar