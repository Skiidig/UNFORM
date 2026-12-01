import { useSyncExternalStore } from 'react'
import {
  isSiteMotionPaused,
  isSystemMotionReduced,
  setSiteMotionPaused,
  subscribeMotionPreference,
} from '../motion/motionPreferences'

const defaultPreference = () => false

export function MotionSetting() {
  const systemReduced = useSyncExternalStore(subscribeMotionPreference, isSystemMotionReduced, defaultPreference)
  const paused = useSyncExternalStore(subscribeMotionPreference, isSiteMotionPaused, defaultPreference)

  return (
    <button
      type="button"
      className="motion-setting meta"
      aria-label={systemReduced ? 'Motion reduced by system preference' : 'Motion'}
      aria-pressed={!systemReduced && !paused}
      disabled={systemReduced}
      onClick={() => setSiteMotionPaused(!paused)}
    >
      Motion <span aria-hidden="true">{systemReduced ? 'reduced' : paused ? 'off' : 'on'}</span>
    </button>
  )
}
