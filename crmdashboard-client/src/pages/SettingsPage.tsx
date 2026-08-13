import { useState } from 'react'
import './SettingsPage.css'

type SettingSection = {
  id: string
  title: string
  description: string
}

const sections: SettingSection[] = [
  {
    id: 'general',
    title: 'General',
    description: 'Workspace name, timezone, date format, and language.',
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Email, push, and in-app alerts for deals and tasks.',
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Password, two-factor authentication, and sessions.',
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description: 'Connect third-party tools and manage API keys.',
  },
  {
    id: 'billing',
    title: 'Billing',
    description: 'Subscription plan, invoices, and payment method.',
  },
  {
    id: 'team',
    title: 'Team Members',
    description: 'Invite users, assign roles, and manage permissions.',
  },
]

export function SettingsPage() {
  const [active, setActive] = useState('general')
  const [workspace, setWorkspace] = useState('CRM Shibu')
  const [timezone, setTimezone] = useState('UTC-05:00 Eastern Time')
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY')
  const [currency, setCurrency] = useState('USD')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [pushAlerts, setPushAlerts] = useState(false)
  const [weeklyDigest, setWeeklyDigest] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p className="subtitle">Manage workspace preferences and account options</p>
        </div>
      </div>

      <div className="settings-layout">
        <aside className="settings-nav">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`settings-nav-item ${active === section.id ? 'active' : ''}`}
              onClick={() => setActive(section.id)}
            >
              <span className="settings-nav-title">{section.title}</span>
              <span className="settings-nav-desc">{section.description}</span>
            </button>
          ))}
        </aside>

        <section className="settings-panel card">
          {active === 'general' && (
            <div className="settings-group">
              <h2>General Settings</h2>
              <div className="form-row">
                <label htmlFor="workspace">Workspace Name</label>
                <input
                  id="workspace"
                  type="text"
                  value={workspace}
                  onChange={(e) => setWorkspace(e.target.value)}
                />
              </div>
              <div className="form-row">
                <label htmlFor="timezone">Timezone</label>
                <select
                  id="timezone"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                >
                  <option>UTC-08:00 Pacific Time</option>
                  <option>UTC-07:00 Mountain Time</option>
                  <option>UTC-06:00 Central Time</option>
                  <option>UTC-05:00 Eastern Time</option>
                  <option>UTC+00:00 London</option>
                  <option>UTC+05:30 India Standard Time</option>
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="date-format">Date Format</label>
                <select
                  id="date-format"
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                >
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="currency">Default Currency</label>
                <select
                  id="currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>
            </div>
          )}

          {active === 'notifications' && (
            <div className="settings-group">
              <h2>Notification Preferences</h2>
              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                />
                <span className="toggle-slider" />
                <span className="toggle-label">
                  <strong>Email Alerts</strong>
                  <small>Get notified when deals move stages or tasks are assigned.</small>
                </span>
              </label>
              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={pushAlerts}
                  onChange={(e) => setPushAlerts(e.target.checked)}
                />
                <span className="toggle-slider" />
                <span className="toggle-label">
                  <strong>Push Notifications</strong>
                  <small>Receive browser push alerts in real time.</small>
                </span>
              </label>
              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={weeklyDigest}
                  onChange={(e) => setWeeklyDigest(e.target.checked)}
                />
                <span className="toggle-slider" />
                <span className="toggle-label">
                  <strong>Weekly Digest</strong>
                  <small>A summary of pipeline changes every Monday.</small>
                </span>
              </label>
            </div>
          )}

          {active === 'security' && (
            <div className="settings-group">
              <h2>Security</h2>
              <div className="form-row">
                <label htmlFor="current-password">Current Password</label>
                <input id="current-password" type="password" placeholder="••••••••" />
              </div>
              <div className="form-row">
                <label htmlFor="new-password">New Password</label>
                <input id="new-password" type="password" placeholder="••••••••" />
              </div>
              <div className="form-row">
                <label htmlFor="confirm-password">Confirm New Password</label>
                <input id="confirm-password" type="password" placeholder="••••••••" />
              </div>
              <div className="info-box">
                Two-factor authentication is currently <strong>disabled</strong>.
              </div>
            </div>
          )}

          {active === 'integrations' && (
            <div className="settings-group">
              <h2>Integrations</h2>
              <div className="integration-list">
                <div className="integration-row">
                  <div>
                    <strong>Slack</strong>
                    <p>Post deal updates to channels.</p>
                  </div>
                  <span className="status-pill inactive">Not connected</span>
                </div>
                <div className="integration-row">
                  <div>
                    <strong>Google Calendar</strong>
                    <p>Sync meetings and follow-ups.</p>
                  </div>
                  <span className="status-pill active">Connected</span>
                </div>
                <div className="integration-row">
                  <div>
                    <strong>Mailchimp</strong>
                    <p>Sync contacts to email campaigns.</p>
                  </div>
                  <span className="status-pill inactive">Not connected</span>
                </div>
              </div>
            </div>
          )}

          {active === 'billing' && (
            <div className="settings-group">
              <h2>Billing</h2>
              <div className="billing-card">
                <div>
                  <p className="billing-plan">Professional Plan</p>
                  <p className="billing-price">$49 / month</p>
                </div>
                <button className="btn-secondary">Change Plan</button>
              </div>
              <div className="info-box">
                Next invoice: <strong>July 15, 2026</strong>
              </div>
            </div>
          )}

          {active === 'team' && (
            <div className="settings-group">
              <h2>Team Members</h2>
              <div className="team-list">
                <div className="team-row">
                  <span className="team-avatar">S</span>
                  <div className="team-info">
                    <p className="team-name">Shibu</p>
                    <p className="team-email">shibu@crmdashboard.local</p>
                  </div>
                  <span className="role-pill admin">Admin</span>
                </div>
                <div className="team-row">
                  <span className="team-avatar">A</span>
                  <div className="team-info">
                    <p className="team-name">Alex Morgan</p>
                    <p className="team-email">alex@crmdashboard.local</p>
                  </div>
                  <span className="role-pill">Sales Rep</span>
                </div>
                <div className="team-row">
                  <span className="team-avatar">J</span>
                  <div className="team-info">
                    <p className="team-name">Jordan Lee</p>
                    <p className="team-email">jordan@crmdashboard.local</p>
                  </div>
                  <span className="role-pill">Viewer</span>
                </div>
              </div>
              <button className="btn-primary">Invite Member</button>
            </div>
          )}

          <div className="settings-actions">
            <button className="btn-primary" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
