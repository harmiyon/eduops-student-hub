import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

function App() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="app-main">
        <Header />

        <section className="dashboard-placeholder">
          <div>
            <span className="section-label">Operational Action Centre</span>
            <h2>Good morning.</h2>
            <p>
              This dashboard will show what needs attention, what is due today,
              what may become a risk, and what is coming next.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App