function Header() {
  return (
    <header className="app-header">
      <div>
        <span className="page-eyebrow">Operations</span>
        <h1>Dashboard</h1>
      </div>

      <div className="header-actions">
        <button type="button" className="demo-pill">
          Portfolio Demo | Fictional Data
        </button>

        <div className="role-switcher">
          <span>Viewing as</span>
          <strong>Operations Admin</strong>
        </div>
      </div>
    </header>
  )
}

export default Header