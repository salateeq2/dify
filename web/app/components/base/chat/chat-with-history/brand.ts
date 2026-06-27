import type { AppData } from '@/models/share'

export type PublicChatBranding = {
  assistantLabel: string
  emptyHeading: string
  emptyHelper: string
  introDescription: string
  introTitle: string
  quickPrompts: string[]
  subtitle: string
  title: string
  welcomeStatement: string
}

const IH_SHARE_CODES = new Set([
  'jQlFm2keQdgfwC8Z',
])

const IH_BRANDING: PublicChatBranding = {
  title: 'I.H. Consultants',
  assistantLabel: 'AI Advisory Assistant',
  subtitle: 'Strategic & Financial Advisory Intelligence',
  introTitle: 'AI-Enabled Advisory Support',
  introDescription: 'Receive structured advisory support across financial analysis, management reporting, Saudi market navigation, capital structuring, ECA-backed opportunities, governance, and strategic documentation.',
  emptyHeading: 'How can I support your advisory work today?',
  emptyHelper: 'Share your business question, upload relevant context, or ask for a client-ready report draft.',
  quickPrompts: [
    'Prepare an executive summary',
    'Review financial assumptions',
    'Create a market entry brief',
    'Draft a bank-ready financing narrative',
    'Summarize risks and recommendations',
    'Build a board-ready advisory note',
  ],
  welcomeStatement: 'From an advisory perspective, I can help you structure executive summaries, assess assumptions, frame risks, and produce client-ready drafts with clear next steps.',
}

const matchesSiteTitle = (siteTitle?: string) => {
  const normalizedTitle = siteTitle?.trim().toLowerCase()

  return normalizedTitle === 'i.h. consultants'
    || normalizedTitle === 'ih consultants'
    || normalizedTitle === 'i.h. consultants ai advisory assistant'
}

export const getPublicChatBranding = ({
  appData,
  shareCode,
}: {
  appData?: AppData | null
  shareCode?: string | null
}) => {
  if (shareCode && IH_SHARE_CODES.has(shareCode))
    return IH_BRANDING

  if (matchesSiteTitle(appData?.site.title))
    return IH_BRANDING

  return null
}
