import { useSyncExternalStore } from 'react'
import {
  getMotionPreference,
  getServerMotionPreference,
  subscribeMotionPreference,
  type MotionPreference,
} from './motionPreferences'

/**
 * React binding for the shared motion preference. Re-renders when the user
 * changes `prefers-reduced-motion`, without a reload. StrictMode subscription
 * cycles are balanced by the shared store.
 */
export function useMotionPreference(): MotionPreference {
  return useSyncExternalStore(
    subscribeMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  )
}
