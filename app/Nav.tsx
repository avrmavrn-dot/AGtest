'use client'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import { mergeTheme, type Theme } from './theme'

interface Settings {
  store_name: string
  logo_url: string
  accent_color: string
  theme?: Partial<Theme>
}

function getInitialSettings(): Settings | null {
  if (typeof window === 'undefined') return null
  const cached = localStorage.getItem('siteSettings')
  if (cached) { try { return JSON.parse(cached) } catch { return null } }
  return null
}

export default function Nav({ cartCount, bounce }: { cartCount?: number, bounce?: boolean }) {
  const [settings, setSettings] = useState<Settings | null>(getInitialSettings)
  const [localCartCount, setLocalCartCount] = useState(0)

  useEffect(() => {
    fetchSettings()
    const stored = localStorage.getItem('cart')
    if (stored) {
      const cart = JSON.parse(stored)
      setLocalCartCount(cart.reduce((a: number, b: { qty: number }) => a + b.qty, 0))
    }
    const handleVisibility = () => {
      const s = localStorage.getItem('cart')
      if (s) { const c = JSON.parse(s); setLocalCartCount(c.reduce((a: number, b: { qty: number }) => a + b.qty, 0)) }
      else setLocalCartCount(0)
    }
    window.addEventListener('focus', handleVisibility)
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('storage', handleVisibility)
    return () => {
      window.removeEventListener('focus', handleVisibility)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('storage', handleVisibility)
    }
  }, [])

  async function fetchSettings() {
    const { data } = await supabase.from('settings').select('*').single()
    if (data) { setSettings(data); localStorage.setItem('siteSettings', JSON.stringify(data)) }
  }

  const t = mergeTheme(settings?.theme)
  const accent = settings?.accent_color || '#C0392B'

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        :root { --accent: ${accent}; }
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Lato:wght@400;700&family=Montserrat:wght@400;600;700;900&family=Playfair+Display:wght@400;700&display=swap');
      ` }} />
      <nav style={{
        position: t.nav_sticky ? 'sticky' : 'relative',
        top: 0, zIndex: 100,
        background: t.bg_nav,
        backdropFilter: t.bg_nav.includes('rgba') ? 'blur(12px)' : 'none',
        borderBottom: `1px solid ${t.border_nav_color}`,
        padding: '0 16px',
        height: t.nav_height,
        display: 'flex', alignItems: 'center', gap: 8,
        fontFamily: t.font_body,
      }}>
        <div onClick={() => window.location.href = '/'} style={{ fontFamily: t.font_heading, fontSize: 20, fontWeight: t.font_weight_heading, flex: 1, color: t.text_nav, cursor: 'pointer' }}>
          {settings?.logo_url
            ? <img src={settings.logo_url} alt="logo" style={{ height: t.nav_height - 20, objectFit: 'contain' }} />
            : <span>{settings?.store_name || 'Sale Away'}</span>}
        </div>
        <button onClick={() => window.location.href = '/cart'} style={{
          background: accent, color: '#fff', border: 'none',
          borderRadius: t.radius_btn, padding: '8px 20px',
          fontWeight: t.font_weight_btn, cursor: 'pointer', fontSize: 13,
          transform: bounce ? 'scale(1.3)' : 'scale(1)',
          transition: 'all 0.2s ease',
          boxShadow: `0 4px 12px ${accent}4D`,
        }}>
          🛒 Cart ({cartCount ?? localCartCount})
        </button>
      </nav>
    </>
  )
}