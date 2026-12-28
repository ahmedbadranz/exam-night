/**
 * GA4 event tracking through a hidden same-origin bridge.
 *
 * The main page keeps loading GTM (GTM-N5RDNWJH), which owns the initial
 * page_view and enhanced measurement. GTM overwrites dataLayer.push and the
 * container has no custom-event tags, so extra SPA page views and app events
 * are relayed to a tiny same-origin helper page (public/analytics-bridge.html)
 * that runs gtag.js directly for the same GA4 property. Sharing origin means
 * both loaders use the same _ga cookies (client id + session), so events stay
 * in one GA4 session without adding tags in the GTM UI.
 *
 * Analytics must never affect app behaviour: every call is best-effort and
 * silently ignored if iframes or the bridge are unavailable.
 */

export type AnalyticsParam = string | number | boolean | null | undefined
export type AnalyticsParams = Record<string, AnalyticsParam>

const GA_MEASUREMENT_ID = 'G-7BHNW4WKES'
const BRIDGE_PATH = 'analytics-bridge.html'
const READY_MESSAGE = 'exam-night:ga-bridge-ready'
const EVENT_MESSAGE = 'exam-night:ga-event'
const MAX_QUEUE = 100

interface AnalyticsMessage {
  type: typeof EVENT_MESSAGE
  name: string
  params: Record<string, string | number | boolean>
}

let bridge: HTMLIFrameElement | null = null
let initialized = false
let ready = false
const queue: AnalyticsMessage[] = []

function targetOrigin() {
  const origin = window.location.origin
  return origin === 'null' ? '*' : origin
}

function cleanParams(params: AnalyticsParams): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    out[key] = value
  }
  return out
}

function postToBridge(message: AnalyticsMessage) {
  if (!bridge?.contentWindow) return false
  try {
    bridge.contentWindow.postMessage(message, targetOrigin())
    return true
  } catch {
    return false
  }
}

function flushQueue() {
  if (!ready) return
  while (queue.length) {
    const message = queue.shift()
    if (!message) break
    if (!postToBridge(message)) {
      queue.unshift(message)
      break
    }
  }
}

function initBridge() {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return
  initialized = true

  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin && window.location.origin !== 'null') return
    if (bridge && event.source !== bridge.contentWindow) return
    const data = event.data as { type?: string } | null
    if (!data || data.type !== READY_MESSAGE) return
    ready = true
    flushQueue()
  })

  try {
    const frame = document.createElement('iframe')
    frame.src = new URL(BRIDGE_PATH, document.baseURI).toString()
    frame.title = 'Analytics bridge'
    frame.tabIndex = -1
    frame.setAttribute('aria-hidden', 'true')
    frame.setAttribute('data-ga-bridge', GA_MEASUREMENT_ID)
    frame.style.display = 'none'
    ;(document.body || document.documentElement).appendChild(frame)
    bridge = frame
  } catch {
    // No iframe support: analytics is skipped, the app keeps working.
    bridge = null
  }
}

function send(name: string, params: AnalyticsParams = {}) {
  initBridge()
  if (!bridge) return
  const message: AnalyticsMessage = {
    type: EVENT_MESSAGE,
    name,
    params: cleanParams({
      page_location: window.location.href,
      page_title: document.title,
      ...params,
    }),
  }
  if (ready) {
    postToBridge(message)
  } else {
    // Keep the queue bounded if the bridge never becomes ready.
    if (queue.length >= MAX_QUEUE) queue.shift()
    queue.push(message)
  }
}

/** Start loading the hidden gtag helper as early as possible. */
export function initAnalytics() {
  initBridge()
}

/** Send a custom GA4 event through the bridge. */
export function trackEvent(name: string, params: AnalyticsParams = {}) {
  send(name, params)
}

/** Send an SPA page_view event through the bridge. */
export function trackPageView(params: AnalyticsParams = {}) {
  send('page_view', params)
}
