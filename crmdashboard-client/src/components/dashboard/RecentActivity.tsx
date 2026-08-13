import { activityIcon, relativeTime } from '../../lib/utils'
import type { RecentActivity as RecentActivityType } from '../../types/dashboard'

type RecentActivityProps = {
  activities: RecentActivityType[]
  loading: boolean
}

export function RecentActivity({ activities, loading }: RecentActivityProps) {
  return (
    <div className="card activities-card">
      <h2>Recent Activity</h2>
      <ul className="activity-list">
        {activities.map((activity) => (
          <li key={activity.id} className="activity-item">
            <span className="activity-icon">{activityIcon[activity.type] ?? '🔔'}</span>
            <div className="activity-body">
              <p className="activity-desc">{activity.description}</p>
              <p className="activity-meta">
                {activity.user} • {relativeTime(activity.timestamp)}
              </p>
            </div>
          </li>
        ))}
        {activities.length === 0 && !loading && (
          <li className="activity-empty">No recent activity</li>
        )}
      </ul>
    </div>
  )
}
