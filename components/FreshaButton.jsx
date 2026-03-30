'use client'

/**
 * FreshaButton
 * ─────────────────────────────────────────────────────────────────────────────
 * Wraps the official Fresha booking widget trigger.
 *
 * HOW TO SET UP:
 *  1. Go to your Fresha Business dashboard
 *  2. Settings → Online Booking → Booking Widget
 *  3. Copy your "slug" from the embed code  (data-url attribute)
 *  4. Replace FRESHA_SLUG below with your real slug
 *
 * The widget opens as an overlay — no redirect, stays on your site.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const FRESHA_SLUG = 'YOUR_FRESHA_SLUG' // ← replace this

export default function FreshaButton({ className, children }) {
  return (
    <a
      href={`https://www.fresha.com/book-now/${FRESHA_SLUG}`}
      target="_blank"
      rel="noopener noreferrer"
      // When the Fresha script is loaded, it intercepts clicks on
      // elements with data-fresha-widget and opens the overlay.
      // The href is a fallback for when JS hasn't loaded yet.
      data-fresha-widget
      data-url={`https://www.fresha.com/book-now/${FRESHA_SLUG}`}
      className={className}
    >
      {children}
    </a>
  )
}
