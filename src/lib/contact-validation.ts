export const contactTopics = [
  { id: 'general', label: 'General question', to: 'info@macmsa.com', prompt: 'Ask us anything — events, membership, getting involved.' },
  { id: 'prayer-space', label: 'Prayer space issue', to: 'info@macmsa.com', prompt: "Tell us which room, what's wrong, and when you noticed it." },
  { id: 'collaboration', label: 'Collaboration', to: 'info@macmsa.com', prompt: 'Who you are, what you have in mind, and rough dates.' },
  { id: 'sponsorship', label: 'Sponsorship', to: 'info@macmsa.com', prompt: "Your organisation, what you'd like to support, and the best way to reach you." },
  { id: 'media', label: 'Media request', to: 'info@macmsa.com', prompt: "Your outlet, your deadline, and what you're working on." },
  { id: 'mimc', label: 'MIMC', to: 'mimc@macmsa.com', prompt: 'Speaking, sponsoring, vendor booths, volunteering, or questions about MIMC.' },
  { id: 'website', label: 'Website correction', to: 'tech@macmsa.com', prompt: "Which page, what's wrong, and what it should say. A link helps a lot." },
  { id: 'islamophobia', label: 'Report Islamophobia', to: 'info@macmsa.com', prompt: '' },
];
export function validateContact(data: { name: string; email: string; message: string }) {
  const errors: Record<string, string> = {};
  if (!data.name.trim()) errors['name'] = 'Tell us your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors['email'] = 'Enter an email we can reply to, like name@mcmaster.ca.';
  if (data.message.trim().length < 10) errors['message'] = 'Add a few more details so we can help (at least 10 characters).';
  return errors;
}
