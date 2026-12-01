import ActionRow from './ActionRow'
import { dashboardActions } from '../data/actions'
import type { ActionTiming } from '../data/actions'

const groups: { key: ActionTiming; label: string }[] = [
  { key: 'overdue', label: 'Overdue' },
  { key: 'today', label: 'Due Today' },
  { key: 'upcoming', label: 'Upcoming' },
]

function ActionRequired() {
  return (
    <section className="action-section">
      <div className="section-heading">
        <div>
          <span className="section-label">Work Queue</span>
          <h3>Action Required</h3>
        </div>

        <div className="view-toggle" aria-label="Action ownership view">
          <button type="button" className="active">
            Mine
          </button>
          <button type="button">
            Everyone
          </button>
        </div>
      </div>

      <div className="action-groups">
        {groups.map((group) => {
          const actions = dashboardActions.filter(
            (action) => action.timing === group.key,
          )

          return (
            <div className="action-group" key={group.key}>
              <div className="action-group__header">
                <h4>{group.label}</h4>
                <span>{actions.length}</span>
              </div>

              <div className="action-list">
                {actions.map((action) => (
                  <ActionRow key={action.id} action={action} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ActionRequired