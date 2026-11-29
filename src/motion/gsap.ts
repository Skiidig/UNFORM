/**
 * Central GSAP entry point.
 *
 * This module is the single place where GSAP plugins are registered. Import
 * `gsap` and plugin classes from here rather than directly from the package so
 * every consumer shares the same registered instance.
 *
 * Registration is idempotent: module evaluation happens once per bundle, and
 * `gsap.registerPlugin()` tolerates repeated calls after a Vite HMR update. No
 * timelines, tweens, or ScrollTriggers are created at import time.
 *
 * SplitText and Flip are approved future capabilities but stay unregistered
 * until their first real consumer; registration is cheap, yet an unused plugin
 * in the bundle and the registry adds no value now. MorphSVGPlugin is reserved
 * and must not be registered without owner approval.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
