export type SecureInputRule = {
  required?: boolean
  minLength?: number
  maxLength?: number
  type?: 'text' | 'email' | 'number' | 'password'
  min?: number
  max?: number
}

export function sanitizeInput(value: string) {
  return value.replace(/<\s*script[^>]*>.*?<\s*\/\s*script>/gi, '').trim()
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function validateInput(value: string, rules: SecureInputRule) {
  if (rules.required && !value.trim()) return 'This field is required.'
  if (rules.minLength && value.length < rules.minLength)
    return `Minimum length is ${rules.minLength}.`
  if (rules.maxLength && value.length > rules.maxLength)
    return `Maximum length is ${rules.maxLength}.`
  if (rules.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return 'Enter a valid email address.'
  if (rules.type === 'number') {
    const num = Number(value)
    if (Number.isNaN(num)) return 'Enter a valid number.'
    if (rules.min !== undefined && num < rules.min) return `Minimum value is ${rules.min}.`
    if (rules.max !== undefined && num > rules.max) return `Maximum value is ${rules.max}.`
  }
  return null
}

export function validateFile(file: File, opts: { allowedTypes: string[]; maxSizeMB: number }) {
  if (!opts.allowedTypes.includes(file.type)) return 'Unsupported file type.'
  const maxBytes = opts.maxSizeMB * 1024 * 1024
  if (file.size > maxBytes) return `File exceeds ${opts.maxSizeMB}MB.`
  if (/\.(exe|bat|sh|cmd|msi)$/i.test(file.name)) return 'Executable files are not allowed.'
  return null
}

export function getCsrfToken() {
  return 'mock-csrf-token'
}

export async function fetchWithCsrf(url: string, options: RequestInit = {}) {
  const token = getCsrfToken()
  return fetch(url, {
    ...options,
    headers: {
      ...(options.headers ?? {}),
      'X-CSRF-Token': token,
    },
  })
}
