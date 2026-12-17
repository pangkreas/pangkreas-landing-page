type AppEnv = {
  appName: string
  appDescription: string
  apiBaseUrl: string
  contactApiUrl: string | null
  contactEmail: string
  umamiWebsiteId: string | null
  umamiScriptUrl: string | null
  umamiDomains: string | null
  isDevelopment: boolean
  isProduction: boolean
  mode: string
}

function readEnvValue(key: keyof ImportMetaEnv, fallback: string) {
  const value = import.meta.env[key]

  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback
}

function readOptionalEnvValue(key: keyof ImportMetaEnv) {
  const value = readEnvValue(key, '')

  return value.length > 0 ? value : null
}

export const env: AppEnv = {
  appName: readEnvValue('VITE_APP_NAME', 'Pangkreas'),
  appDescription: readEnvValue('VITE_APP_DESCRIPTION', 'Technology that works.'),
  apiBaseUrl: readEnvValue('VITE_API_BASE_URL', '/api'),
  contactApiUrl: readOptionalEnvValue('VITE_CONTACT_API_URL'),
  contactEmail: readEnvValue('VITE_CONTACT_EMAIL', 'contact@pangkreas.com'),
  umamiWebsiteId: readOptionalEnvValue('VITE_UMAMI_WEBSITE_ID'),
  umamiScriptUrl: readOptionalEnvValue('VITE_UMAMI_SCRIPT_URL'),
  umamiDomains: readOptionalEnvValue('VITE_UMAMI_DOMAINS'),
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  mode: import.meta.env.MODE,
}
