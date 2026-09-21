'use client'

import { useState } from 'react'
import { CONTACT_TYPES, INITIAL_CONTACT_FORM } from '@/constants'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState(INITIAL_CONTACT_FORM)
  const update = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }))
  async function handleSubmit(event) {
    event.preventDefault(); setStatus('loading')
    try { 
        const response = await fetch(
            '/api/contact', 
            { 
                method: 'POST', 
                headers: { 
                    'Content-Type': 
                    'application/json' 
                }, 
                body: JSON.stringify(form) 
            }
        ); 
        setStatus(response.ok ? 'success' : 'error') 
    } catch {
        setStatus('error') 
    }
  }
  return 
    <section id="contact" className="section contact-section">
        <div className="shell contact-grid">
            <div className="contact-copy">
                <div className="eyebrow">Prise de contact</div>
                <h2>Une idée de projet ? Parlons-en.</h2>
                <p>Une mission freelance ou une opportunité d’embauche ? Écrivez-moi, je réponds sous 24h ouvrées.</p>
                <div className="contact-links">
                    <a href="mailto:kelly.sowu@gmail.com"><span>✉</span><small>Email Direct<strong>contact@sowu.dev</strong></small></a>
                    <a href="https://www.linkedin.com/in/kelly-sowu-10084238b/" target="_blank" rel="noopener noreferrer"><span>in</span><small>LinkedIn<strong>linkedin.com/in/kelly-sowu</strong></small></a>
                    <a href="https://github.com/Sowu20" target="_blank" rel="noopener noreferrer"><span>&lt;/&gt;</span><small>GitHub Profile<strong>github.com/Sowu20</strong></small></a>
                </div>
                <div className="ready-note">● Prêt à démarrer immédiatement sur votre projet</div>
            </div>
            <div className="contact-form glass-card">
                {status === 'success' ? 
                    <div className="form-success">
                        <span>✓</span>
                        <h3>Message envoyé.</h3>
                        <p>Merci pour votre message, je vous répondrai rapidement.</p>
                    </div> : <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <Field label="Votre Nom *" name="name" value={form.name} onChange={update} placeholder="ex. Jean Dupont" />
                        <Field label="Votre Email *" name="email" type="email" value={form.email} onChange={update} placeholder="jean.dupont@entreprise.com" />
                    </div>
                    <label className="field">
                        <span>Type de Projet</span>
                        <select name="type" value={form.type} onChange={update}>{CONTACT_TYPES.map(type => <option key={type}>{type}</option>)}</select>
                    </label>
                    <label className="field">
                        <span>Message *</span>
                        <textarea name="message" rows="6" required value={form.message} onChange={update} placeholder="Parlez-moi de votre besoin, des objectifs du projet et des délais souhaités." />
                    </label>
                    {status === 'error' && <p className="form-error">Une erreur est survenue. Écrivez-moi directement à contact@sowu.dev.</p>}
                    <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Envoi en cours...' : 'Envoyer le message  →'}</button>
                </form>}
            </div>
        </div>
    </section>
}

function Field({ label, name, type = 'text', value, onChange, placeholder }) { 
    return 
        <label className="field">
            <span>{label}</span>
            <input required name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} />
        </label> 
}