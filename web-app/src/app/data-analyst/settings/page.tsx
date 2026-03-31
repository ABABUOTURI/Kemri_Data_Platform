'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SettingsSidebar } from '@/components/data-analyst/settings/SettingsSidebar'
import { ProfileSettings } from '@/components/data-analyst/settings/ProfileSettings'
import { NotificationSettings } from '@/components/data-analyst/settings/NotificationSettings'
import { DashboardSettings } from '@/components/data-analyst/settings/DashboardSettings'
import { DataSettings } from '@/components/data-analyst/settings/DataSettings'
import { AISettings } from '@/components/data-analyst/settings/AISettings'
import { IntegrationSettings } from '@/components/data-analyst/settings/IntegrationSettings'
import { SecuritySettings } from '@/components/data-analyst/settings/SecuritySettings'
import { SystemSettings } from '@/components/data-analyst/settings/SystemSettings'
import { emitAlert } from '@/lib/alerts'

const sections = [
  { id: 'profile', label: 'Profile' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'dashboard', label: 'Dashboard Preferences' },
  { id: 'data', label: 'Data & Visualization' },
  { id: 'ai', label: 'AI & Insights' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'security', label: 'Security' },
  { id: 'system', label: 'System' },
]

export default function DataAnalystSettingsPage() {
  const [active, setActive] = useState('profile')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const [profile, setProfile] = useState({ name: 'Analyst Jane', email: 'analyst@gmail.com', role: 'Data Analyst' })
  const [notifications, setNotifications] = useState({
    emailEnabled: true,
    frequency: 'Daily',
    triggers: { newResponses: true, insights: true, anomalies: false },
  })
  const [dashboardPrefs, setDashboardPrefs] = useState({
    landingPage: 'Overview',
    dateRange: 'Last 30 days',
    aiInsights: true,
    drilldown: true,
  })
  const [dataPrefs, setDataPrefs] = useState({
    chartType: 'Bar',
    refreshInterval: '15 minutes',
    liveUpdates: false,
    sampling: true,
  })
  const [aiPrefs, setAiPrefs] = useState({
    enabled: true,
    sensitivity: 'Medium',
    predictionMode: 'Short-term',
  })
  const [integrations, setIntegrations] = useState({
    slackEnabled: false,
    apiKey: '',
    webhook: '',
  })
  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionInfo: 'Active session - Nairobi (Chrome)',
  })
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [system, setSystem] = useState({
    theme: 'Light',
    language: 'English',
    timezone: 'Africa/Nairobi',
  })

  const handleSave = () => {
    if (!profile.email.includes('@')) {
      setMessage('Please enter a valid email.')
      emitAlert({ type: 'error', title: 'Invalid email', message: 'Use a valid email format.' })
      return
    }
    if (passwords.next && passwords.next !== passwords.confirm) {
      setMessage('Passwords do not match.')
      emitAlert({ type: 'error', title: 'Password mismatch', message: 'Check your new password.' })
      return
    }
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setMessage('Settings saved successfully.')
      emitAlert({
        type: 'success',
        variant: 'expanded',
        title: 'Settings saved',
        message: 'Your preferences have been updated.',
      })
      setTimeout(() => setMessage(''), 2500)
    }, 800)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
          <p className="text-sm text-slate-500">
            Manage your preferences, integrations, and system behavior
          </p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {message && (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {message}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[20%_80%]">
        <SettingsSidebar active={active} items={sections} onSelect={setActive} />
        <div className="space-y-4">
          {active === 'profile' && (
            <ProfileSettings
              name={profile.name}
              email={profile.email}
              role={profile.role}
              onChange={(key) => (value) => setProfile((prev) => ({ ...prev, [key]: value }))}
            />
          )}
          {active === 'notifications' && (
            <NotificationSettings
              emailEnabled={notifications.emailEnabled}
              frequency={notifications.frequency}
              triggers={notifications.triggers}
              onToggle={(key) => {
                if (key === 'emailEnabled') {
                  setNotifications((prev) => ({ ...prev, emailEnabled: !prev.emailEnabled }))
                  return
                }
                setNotifications((prev) => ({
                  ...prev,
                  triggers: { ...prev.triggers, [key]: !prev.triggers[key] },
                }))
              }}
              onFrequencyChange={(value) => setNotifications((prev) => ({ ...prev, frequency: value }))}
            />
          )}
          {active === 'dashboard' && (
            <DashboardSettings
              landingPage={dashboardPrefs.landingPage}
              dateRange={dashboardPrefs.dateRange}
              aiInsights={dashboardPrefs.aiInsights}
              drilldown={dashboardPrefs.drilldown}
              onChange={(key, value) => setDashboardPrefs((prev) => ({ ...prev, [key]: value }))}
            />
          )}
          {active === 'data' && (
            <DataSettings
              chartType={dataPrefs.chartType}
              refreshInterval={dataPrefs.refreshInterval}
              liveUpdates={dataPrefs.liveUpdates}
              sampling={dataPrefs.sampling}
              onChange={(key, value) => setDataPrefs((prev) => ({ ...prev, [key]: value }))}
            />
          )}
          {active === 'ai' && (
            <AISettings
              enabled={aiPrefs.enabled}
              sensitivity={aiPrefs.sensitivity}
              predictionMode={aiPrefs.predictionMode}
              onChange={(key, value) => setAiPrefs((prev) => ({ ...prev, [key]: value }))}
            />
          )}
          {active === 'integrations' && (
            <IntegrationSettings
              slackEnabled={integrations.slackEnabled}
              apiKey={integrations.apiKey}
              webhook={integrations.webhook}
              onChange={(key, value) => setIntegrations((prev) => ({ ...prev, [key]: value }))}
            />
          )}
          {active === 'security' && (
            <SecuritySettings
              twoFactor={security.twoFactor}
              sessionInfo={security.sessionInfo}
              passwords={passwords}
              onChange={(key, value) => setSecurity((prev) => ({ ...prev, [key]: value }))}
              onPasswordChange={(key, value) => setPasswords((prev) => ({ ...prev, [key]: value }))}
            />
          )}
          {active === 'system' && (
            <SystemSettings
              theme={system.theme}
              language={system.language}
              timezone={system.timezone}
              onChange={(key, value) => setSystem((prev) => ({ ...prev, [key]: value }))}
            />
          )}
        </div>
      </div>
    </div>
  )
}

