'use client'

import { Card } from '@/components/ui/card'
import type { SettingsSection } from '@/components/settings/SettingsSidebar'
import { GeneralSettings } from '@/components/settings/GeneralSettings'
import { PreferenceSettings } from '@/components/settings/PreferenceSettings'
import { SecuritySettings } from '@/components/settings/SecuritySettings'
import { SyncSettings } from '@/components/settings/SyncSettings'
import { FileUploadSettings } from '@/components/settings/FileUploadSettings'
import { MediaTypeSettings } from '@/components/settings/MediaTypeSettings'
import { NotificationSettings } from '@/components/settings/NotificationSettings'

export type SettingsData = {
  platformName: string
  organizationName: string
  address: string
  contactEmail: string
  logoUrl: string
  primaryColor: string
  timezone: string
  language: string
  dateFormat: string
  landingPage: string
  darkMode: boolean
  minPasswordLength: number
  requireSpecialChars: boolean
  enable2FA: boolean
  sessionTimeout: string
  ipRestrictions: string
  auditLogging: boolean
  offlineSync: boolean
  backgroundUpload: boolean
  maxRetryAttempts: number
  syncFrequency: string
  conflictResolution: string
  maxUploadSize: string
  allowedFileTypes: string[]
  encryptedUploads: boolean
  storageProvider: string
  allowedMediaTypes: string[]
  maxMediaSize: string
  gpsTaggedPhotos: boolean
  fieldEvidenceUpload: boolean
  emailNotifications: boolean
  surveyCompletionAlerts: boolean
  datasetExportNotifications: boolean
  userLoginAlerts: boolean
  notificationFrequency: string
}

type SettingsContentProps = {
  active: SettingsSection
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const headers: Record<SettingsSection, string> = {
  general: 'General Information',
  preferences: 'Preferences',
  security: 'Security',
  sync: 'Sync Settings',
  uploads: 'File Uploads',
  media: 'Media Types',
  notifications: 'Notifications',
}

export function SettingsContent({ active, data, onChange }: SettingsContentProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="border-b border-slate-200 pb-3">
        <h2 className="text-lg font-semibold text-slate-900">{headers[active]}</h2>
      </div>
      <div className="pt-4 transition-all duration-200">
        {active === 'general' && <GeneralSettings data={data} onChange={onChange} />}
        {active === 'preferences' && <PreferenceSettings data={data} onChange={onChange} />}
        {active === 'security' && <SecuritySettings data={data} onChange={onChange} />}
        {active === 'sync' && <SyncSettings data={data} onChange={onChange} />}
        {active === 'uploads' && <FileUploadSettings data={data} onChange={onChange} />}
        {active === 'media' && <MediaTypeSettings data={data} onChange={onChange} />}
        {active === 'notifications' && (
          <NotificationSettings data={data} onChange={onChange} />
        )}
      </div>
    </Card>
  )
}
