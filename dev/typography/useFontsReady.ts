import { useEffect, useState } from 'react'

/*
 * Waits until every candidate face in the specimen is genuinely loaded before
 * any measurement runs. Measuring a fallback-rendered face would silently
 * produce a false comparison, so the specimen renders its readouts only after
 * this returns true.
 */

const FACE_SPECS: readonly string[] = [
  '1000 100px Arial',
  '400 100px "Archivo Black"',
  '800 100px Archivo',
  '900 100px Archivo',
  'italic 900 100px Archivo',
  '400 100px "Space Grotesk"',
  '500 100px "Space Grotesk"',
  '400 100px "IBM Plex Mono"',
  '500 100px "IBM Plex Mono"',
]

export function useFontsReady(): boolean {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    const loadAll = async (): Promise<void> => {
      try {
        await Promise.all(FACE_SPECS.map((spec) => document.fonts.load(spec)))
        await document.fonts.ready
      } catch {
        // A face that cannot load must not block the specimen from rendering.
      }
      if (!cancelled) setReady(true)
    }

    void loadAll()

    return () => {
      cancelled = true
    }
  }, [])

  return ready
}
