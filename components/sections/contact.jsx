'use client'


import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const input = {
    width: '100%', padding: '10px 14px', fontSize: 14,
    border: '1px solid var(--border)', borderRadius: 9,
    background: 'var(--surface)', color: 'var(--text)',
    outline: 'none', transition: 'border-color .2s', fontFamily: 'inherit',
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setStatus('success')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{ maxWidth: 1024, margin: '0 auto', padding: '5rem 1.5rem', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 540 }}>
        <h2 style={{ fontSize: 24, fontWeight: 500, marginBottom: 10 }}>Travaillons ensemble</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 36, fontSize: 15 }}>
          Une idee de projet ? Une mission freelance ? Ecrivez-moi — je reponds sous 24h.
        </p>

        {status === 'success' ? (
          <div style={{ padding: '1.25rem 1.5rem', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 12, color: '#065F46', fontSize: 14 }}>
            Message envoye ! Je vous reponds tres vite.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[['name','Nom','text','Marie Dupont'],['email','Email','email','marie@exemple.fr']].map(([id,label,type,ph]) => (
                <div key={id} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor={id} style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', letterSpacing: '0.03em' }}>{label}</label>
                  <input id={id} name={id} type={type} placeholder={ph} required
                    value={form[id]} onChange={e => setForm(v => ({ ...v, [id]: e.target.value }))}
                    style={input}
                    onFocus={e => e.target.style.borderColor='var(--indigo)'}
                    onBlur={e => e.target.style.borderColor='var(--border)'}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="message" style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', letterSpacing: '0.03em' }}>Message</label>
              <textarea id="message" name="message" rows={5} placeholder="Decrivez votre projet..." required
                value={form.message} onChange={e => setForm(v => ({ ...v, message: e.target.value }))}
                style={{ ...input, resize: 'vertical', minHeight: 120 }}
                onFocus={e => e.target.style.borderColor='var(--indigo)'}
                onBlur={e => e.target.style.borderColor='var(--border)'}
              />
            </div>
            {status === 'error' && (
              <p style={{ fontSize: 13, color: '#DC2626' }}>Une erreur est survenue. Reessayez ou ecrivez directement a contact@exemple.fr</p>
            )}
            <button type="submit" disabled={status === 'loading'} style={{
              alignSelf: 'flex-start', padding: '12px 28px',
              background: status === 'loading' ? 'var(--muted)' : 'var(--indigo)',
              color: '#fff', fontSize: 14, fontWeight: 500,
              borderRadius: 10, border: 'none',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit', transition: 'opacity .2s',
            }}>
              {status === 'loading' ? 'Envoi...' : 'Envoyer le message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}