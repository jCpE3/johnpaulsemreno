import { useEffect, useState } from 'react'
import Background from './components/Background.jsx'
import Loader from './components/Loader.jsx'

// Timings in ms. The page is built while the logo is already finished and standing still,
// so the animation never competes with heavy work, even on a slow phone.
const FETCH_AT = 350 // start downloading the page once the logo animation is running
const BUILD_AT = 2800 // earliest moment the page is built behind the screen
const FADE_DELAY = 500 // let the page settle before the screen fades
const FADE_TIME = 1200
const READY_CAP = 2500 // never wait longer than this for fonts and the hero photo

// Fonts and the hero photo decoded, so nothing pops in while the screen fades
function assetsReady() {
  const hero = document.querySelector('img[fetchpriority="high"]')
  const parts = [document.fonts?.ready, hero?.decode?.()].map((p) => Promise.resolve(p).catch(() => {}))
  return Promise.race([Promise.all(parts), new Promise((r) => setTimeout(r, READY_CAP))])
}

export default function Shell() {
  const [App, setApp] = useState(null) // the page component, once downloaded
  const [built, setBuilt] = useState(false) // page is mounted behind the loader
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })))
    document.documentElement.style.overflow = 'hidden'

    const download = wait(reduce ? 0 : FETCH_AT)
      .then(() => import('./App.jsx'))
      .then((m) => !cancelled && setApp(() => m.default))
    const minTime = wait(reduce ? 400 : BUILD_AT)

    Promise.all([download, minTime, loaded])
      .then(() => {
        if (cancelled) return
        setBuilt(true)
        // two frames + a short pause: the page is painted before the screen starts to fade
        return wait(FADE_DELAY).then(assetsReady).then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
      })
      .then(() => {
        if (cancelled) return
        document.documentElement.style.overflow = ''
        setLeaving(true)
        return wait(FADE_TIME)
      })
      .then(() => !cancelled && setGone(true))
      .catch(() => !cancelled && setFailed(true))

    return () => {
      cancelled = true
      document.documentElement.style.overflow = ''
    }
  }, [])

  return (
    <>
      {/* one background for the whole visit: waves rise during loading and carry on behind the page */}
      <Background />
      {built && App && <App ready={leaving} />}
      {!gone && <Loader leaving={leaving} done={built} failed={failed} />}
    </>
  )
}
