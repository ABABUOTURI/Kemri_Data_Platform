'use client'

import { useMemo, useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Topbar } from '@/components/dashboard/Topbar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Save, X } from 'lucide-react'
import {
  SettingsContent,
  type SettingsData,
} from '@/components/settings/SettingsContent'
import { SettingsSidebar, type SettingsSection } from '@/components/settings/SettingsSidebar'
import { emitAlert } from '@/lib/alerts'

const initialSettings: SettingsData = {
  platformName: 'KEMRI Data Collection Platform',
  organizationName: 'KEMRI Research Institute',
  address: 'Nairobi, Kenya',
  contactEmail: 'support@gmail.com',
  logoUrl: '',
  primaryColor: '#06abdd',
  timezone: 'Africa/Nairobi',
  language: 'English',
  dateFormat: 'DD/MM/YYYY',
  landingPage: 'Admin Dashboard',
  darkMode: false,
  minPasswordLength: 8,
  requireSpecialChars: true,
  enable2FA: false,
  sessionTimeout: '30 minutes',
  ipRestrictions: '',
  auditLogging: true,
  offlineSync: true,
  backgroundUpload: true,
  maxRetryAttempts: 3,
  syncFrequency: 'Immediate',
  conflictResolution: 'Server Wins',
  maxUploadSize: '10MB',
  allowedFileTypes: ['CSV', 'JSON'],
  encryptedUploads: false,
  storageProvider: 'Supabase Storage',
  allowedMediaTypes: ['Image', 'Audio'],
  maxMediaSize: '25MB',
  gpsTaggedPhotos: true,
  fieldEvidenceUpload: false,
  emailNotifications: true,
  surveyCompletionAlerts: true,
  datasetExportNotifications: true,
  userLoginAlerts: false,
  notificationFrequency: 'Real-time',
}

export default function AdminSettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSetting, setActiveSetting] = useState<SettingsSection>('general')
  const [settingsData, setSettingsData] = useState<SettingsData>(initialSettings)
  const [savedSettings, setSavedSettings] = useState<SettingsData>(initialSettings)
  const [successMessage, setSuccessMessage] = useState('')

  const unsavedChanges = useMemo(
    () => JSON.stringify(settingsData) !== JSON.stringify(savedSettings),
    [settingsData, savedSettings]
  )

  const handleChange = (patch: Partial<SettingsData>) => {
    setSettingsData((prev) => ({ ...prev, ...patch }))
  }

  const handleCancel = () => {
    setSettingsData(savedSettings)
  }

  const handleSave = () => {
    setSavedSettings(settingsData)
    setSuccessMessage('Settings saved successfully.')
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'Settings saved',
      message: 'System settings have been updated.',
    })
    setTimeout(() => setSuccessMessage(''), 2500)
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <Topbar
          userName="John Doe"
          notifications={2}
          notificationsList={[
            { title: 'System settings updated.', time: '2 hours ago' },
            { title: 'Security policy review pending.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                System Settings
              </h1>
              <p className="text-sm text-slate-500">
                Configure platform preferences, security policies, synchronization rules, and data
                collection standards.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" className="gap-2" onClick={handleCancel} disabled={!unsavedChanges}>
                <X className="h-4 w-4" />
                Cancel
              </Button>
              <Button className="gap-2" onClick={handleSave} disabled={!unsavedChanges}>
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </div>

          {successMessage && (
            <div className="mb-4 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {successMessage}
            </div>
          )}

          <Card className="rounded-xl border-slate-200 bg-slate-100/80 p-4 shadow-sm">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
              <SettingsSidebar active={activeSetting} onChange={setActiveSetting} />
              <SettingsContent active={activeSetting} data={settingsData} onChange={handleChange} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

