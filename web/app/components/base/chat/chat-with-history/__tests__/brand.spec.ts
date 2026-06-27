import type { AppData } from '@/models/share'
import { describe, expect, it } from 'vitest'
import { getPublicChatBranding } from '../brand'

const createAppData = (title: string): AppData => ({
  app_id: 'app-id',
  custom_config: null,
  site: {
    title,
  },
})

describe('getPublicChatBranding', () => {
  // Share-code based overrides are the primary activation path for branded public chats.
  describe('share code activation', () => {
    it('should return the I.H. Consultants branding when the advisory share code matches', () => {
      const branding = getPublicChatBranding({
        appData: createAppData('Generic Chat'),
        shareCode: 'jQlFm2keQdgfwC8Z',
      })

      expect(branding?.title).toBe('I.H. Consultants')
      expect(branding?.assistantLabel).toBe('AI Advisory Assistant')
      expect(branding?.quickPrompts).toContain('Prepare an executive summary')
    })
  })

  // Title matching keeps the branding active if the site metadata already carries the advisory name.
  describe('site title activation', () => {
    it('should return the advisory branding when the site title matches the I.H. Consultants name', () => {
      const branding = getPublicChatBranding({
        appData: createAppData('I.H. Consultants'),
        shareCode: null,
      })

      expect(branding?.subtitle).toBe('Strategic & Financial Advisory Intelligence')
      expect(branding?.emptyHeading).toBe('How can I support your advisory work today?')
    })
  })

  // Unbranded chats should keep the default Dify presentation.
  describe('default behavior', () => {
    it('should return null when the share code and title do not match the advisory profile', () => {
      const branding = getPublicChatBranding({
        appData: createAppData('Operations Assistant'),
        shareCode: 'other-share-code',
      })

      expect(branding).toBeNull()
    })
  })
})
