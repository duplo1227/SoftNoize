export interface ConsentState {
  necessary: true
  analytics: boolean
  marketing: boolean
  /** Timestamp of the decision; null = not decided yet. */
  decidedAt: number | null
}

const STORAGE_KEY = 'sn-consent-v1'

/** Cookie consent shared across the app (banner, footer link, embeds). */
export function useConsent() {
  const state = useState<ConsentState>('consent', () => ({
    necessary: true,
    analytics: false,
    marketing: false,
    decidedAt: null,
  }))
  const bannerOpen = useState('consentBannerOpen', () => false)
  const settingsOpen = useState('consentSettingsOpen', () => false)

  function load() {
    if (import.meta.server) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) state.value = { ...state.value, ...JSON.parse(raw) }
    }
    catch { /* ignore corrupt storage */ }
    bannerOpen.value = state.value.decidedAt === null
  }

  function save(next: { analytics: boolean, marketing: boolean }) {
    state.value = { necessary: true, ...next, decidedAt: Date.now() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
    bannerOpen.value = false
    settingsOpen.value = false
  }

  function reopen() {
    settingsOpen.value = true
    bannerOpen.value = true
  }

  return { state, bannerOpen, settingsOpen, load, save, reopen }
}
