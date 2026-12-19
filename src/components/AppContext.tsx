import { createContext, useContext } from 'react'
import type { Fragrance } from '../types'

export interface AppActions {
  /** Open the WhatsApp inquiry sheet, optionally for one fragrance. */
  openInquiry: (fragrance?: Fragrance) => void
  /** Open the collection quick view. */
  openQuickView: (fragrance: Fragrance) => void
  toast: (message: string) => void
}

export const AppContext = createContext<AppActions>({
  openInquiry: () => {},
  openQuickView: () => {},
  toast: () => {},
})

export const useApp = () => useContext(AppContext)
