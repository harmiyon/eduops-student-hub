import KpiCard from '../components/KpiCard'
import { dashboardKpis } from '../data/dashboard'
import ActionRequired from '../components/ActionRequired'

function Dashboard() {
  return (
    <>
      <section className="dashboard-intro">
        <div>
          <span className="section-label">
            Operational Action Centre
          </span>

          <h2>Good morning.</h2>

          <p>
            See what needs attention, what is due today, what may become
            a risk, and what is coming next.
          </p>
        </div>
      </section>

      <section className="kpi-grid" aria-label="Operational summary">
        {dashboardKpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </section>
      
      <ActionRequired />
    </>
  )
}

export default Dashboard