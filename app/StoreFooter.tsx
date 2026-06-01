'use client'
import { useState } from 'react'
import { type Theme } from './theme'

interface Policy { id: string; title: string; content: string; order: number }

export function StoreFooter({ policies, accent, t }: { policies: Policy[]; accent: string; t: Theme }) {
  const [showModal, setShowModal] = useState(false)
  const [activePolicyId, setActivePolicyId] = useState<string | null>(null)
  const activePolicy = policies.find(p => p.id === activePolicyId) || null

  const footerBg = t.footer_bg || t.bg_footer || '#ffffff'
  const footerText = t.footer_text || t.text_secondary || '#666666'
  const showPoweredBy = t.footer_show_powered_by !== false

  return (
    <>
      <footer style={{ marginTop: 60, padding: '28px 32px', borderTop: `1px solid ${t.border_nav_color}`, background: footerBg, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, fontFamily: t.font_body }}>
        <div style={{ fontFamily: t.font_heading, fontSize: 17, color: footerText }}>My<em style={{ color: accent }}>Store</em></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {policies.length > 0 && (
            <button onClick={() => { setActivePolicyId(policies[0].id); setShowModal(true) }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: footerText, textDecoration: 'underline', padding: 0 }}>
              Policies
            </button>
          )}
          {showPoweredBy && (
            <p style={{ fontSize: 13, color: footerText, margin: 0 }}>Secure checkout powered by Stripe</p>
          )}
        </div>
      </footer>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
          onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}>
          <div style={{ background: t.bg_card, borderRadius: t.radius_card, width: '100%', maxWidth: 680, maxHeight: '88vh', display: 'flex', flexDirection: 'column', boxShadow: '0 8px 40px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: `1px solid ${t.border_card_color}` }}>
              <h2 style={{ fontFamily: t.font_heading, fontSize: 20, margin: 0, color: t.text_primary }}>Policies</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', fontSize: 26, cursor: 'pointer', color: t.text_secondary, lineHeight: 1 }}>×</button>
            </div>
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              <div style={{ width: 180, borderRight: `1px solid ${t.border_card_color}`, overflowY: 'auto', padding: '12px 0', flexShrink: 0 }}>
                {policies.map(pol => (
                  <button key={pol.id} onClick={() => setActivePolicyId(pol.id)}
                    style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 18px', background: activePolicyId === pol.id ? t.bg_page : 'none', border: 'none', borderLeft: activePolicyId === pol.id ? `3px solid ${accent}` : '3px solid transparent', cursor: 'pointer', fontSize: 13, fontWeight: activePolicyId === pol.id ? 600 : 400, color: activePolicyId === pol.id ? t.text_primary : t.text_secondary }}>
                    {pol.title}
                  </button>
                ))}
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
                {activePolicy
                  ? <>
                      <h3 style={{ fontFamily: t.font_heading, fontSize: 18, marginBottom: 16, color: t.text_primary }}>{activePolicy.title}</h3>
                      <div style={{ fontSize: t.font_size_base, color: t.text_secondary, lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{activePolicy.content}</div>
                    </>
                  : <p style={{ color: t.text_secondary, fontSize: 13 }}>Select a policy from the left.</p>}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}