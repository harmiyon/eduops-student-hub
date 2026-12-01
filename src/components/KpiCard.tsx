import type { DashboardKpi } from '../data/dashboard'

type KpiCardProps = {
  kpi: DashboardKpi
}

function KpiCard({ kpi }: KpiCardProps) {
  return (
    <article className={`kpi-card kpi-card--${kpi.tone}`}>
      <div className="kpi-card__top">
        <span className="kpi-card__label">{kpi.label}</span>
        <span className={`kpi-dot kpi-dot--${kpi.tone}`} />
      </div>

      <strong className="kpi-card__value">{kpi.value}</strong>

      <span className="kpi-card__helper">{kpi.helper}</span>
    </article>
  )
}

export default KpiCard