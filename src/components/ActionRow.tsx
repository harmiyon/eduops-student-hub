import type { DashboardAction } from '../data/actions'

type ActionRowProps = {
  action: DashboardAction
}

function ActionRow({ action }: ActionRowProps) {
  return (
    <article className="action-row">
      <div className={`priority-bar priority-bar--${action.priority}`} />

      <div className="action-row__content">
        <div className="action-row__title-line">
          <strong>{action.title}</strong>
          <span className={`priority-badge priority-badge--${action.priority}`}>
            {action.priority}
          </span>
        </div>

        <button type="button" className="action-related">
          {action.relatedTo}
        </button>

        <p>{action.context}</p>
      </div>

      <div className="action-row__meta">
        <span
          className={
            action.timing === 'overdue'
              ? 'due-label due-label--overdue'
              : 'due-label'
          }
        >
          {action.dueLabel}
        </span>

        <span className="action-owner">{action.owner}</span>
      </div>

      <button type="button" className="action-button">
        Open
      </button>
    </article>
  )
}

export default ActionRow
