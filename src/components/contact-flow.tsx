import { useState } from 'react';
import { contactTopics, validateContact } from '@/lib/contact-validation';
export function ContactFlow({ topicId }: { topicId: string }) {
  const topic = contactTopics.find(t => t.id === topicId);
  const [data, setData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState(false);
  if (!topic) return <p className="contact__nudge muted">Pick a topic above to continue.</p>;
  if (topic.id === 'islamophobia') return <div className="safety"><h2>Your safety comes first.</h2><p>We don't collect reports of Islamophobia through this website. Instead, here are the people best placed to help — and you can always talk to us.</p><ol className="safety__steps"><li><strong>In danger right now?</strong><span>On campus, call Campus Security at <a href="tel:+19055224135">905-522-4135</a> (or dial 88 from a campus phone). Off campus, call <a href="tel:911">911</a>.</span></li><li><strong>Report it to McMaster</strong><a href="https://mcmaster.i-sight.com/portal" target="_blank" rel="noreferrer">Official incident & complaint portal</a></li><li><strong>Document it</strong><a href="https://nccm.ca/report-an-incident/" target="_blank" rel="noreferrer">National Council of Canadian Muslims (NCCM)</a></li><li><strong>Talk to MacMSA</strong><span>Email <a href="mailto:info@macmsa.com">info@macmsa.com</a>. Email isn't anonymous — share only what you're comfortable with.</span></li></ol></div>;
  return <form className="contact-form" noValidate onSubmit={e => {
    e.preventDefault(); const next = validateContact(data); setErrors(next);
    if (Object.keys(next).length) return;
    setDraft(true);
    window.location.href = `mailto:${topic.to}?subject=${encodeURIComponent(`[${topic.label}] ${data.subject || 'Message from the website'}`)}&body=${encodeURIComponent(`${data.message}\n\n— ${data.name}\nReply to: ${data.email}`)}`;
  }}>
    <h2 className="contact-form__title"><span className="step-label">Step 2</span> {topic.label}</h2><p className="contact-form__route">Goes to <strong>{topic.to}</strong></p>
    <div className="field-row">{(['name', 'email'] as const).map(key => <div className="field" key={key}><label htmlFor={`field-${key}`}>{key === 'name' ? 'Your name' : 'Email'}</label><input id={`field-${key}`} type={key === 'email' ? 'email' : 'text'} autoComplete={key} value={data[key]} required onChange={e => setData({ ...data, [key]: e.target.value })} aria-invalid={!!errors[key]} />{errors[key] && <p className="field__error" role="alert">{errors[key]}</p>}</div>)}</div>
    <div className="field"><label htmlFor="field-subject">Subject <span className="field__optional">(optional)</span></label><input id="field-subject" maxLength={160} value={data.subject} onChange={e => setData({ ...data, subject: e.target.value })} /></div>
    <div className="field"><label htmlFor="field-message">Message</label><p className="field__hint">{topic.prompt}</p><textarea id="field-message" rows={7} required maxLength={5000} value={data.message} onChange={e => setData({ ...data, message: e.target.value })} aria-invalid={!!errors['message']} />{errors['message'] && <p className="field__error" role="alert">{errors['message']}</p>}</div>
    <p className="small muted">This recreation opens your email app. Your message is not sent or stored by this website.</p>
    <div className="contact-form__actions"><button className="btn" type="submit">Send by email instead ↗</button><p className="small muted">Prefer email? Write to <a href={`mailto:${topic.to}`}>{topic.to}</a>.</p></div>
    {draft && <p role="status">Your email draft is ready. Send it from your email app to finish.</p>}
  </form>;
}
