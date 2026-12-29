import { useMemo, useState } from 'react';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { attributesToProps, htmlToDOM, Element, type DOMNode } from 'html-react-parser';
import { ReferenceMarkup, ImageViewer, VideoPlayer } from '@/components/reference-markup';
import { ContactFlow } from '@/components/contact-flow';
import { EventSchedule } from '@/components/event-schedule';
import episodes from '@/content/episodes.json';
import { contactTopics } from '@/lib/contact-validation';
function walk(nodes: DOMNode[]): Element[] { return nodes.flatMap(n => n instanceof Element ? [n, ...walk(n.children as DOMNode[])] : []); }
function text(n: DOMNode): string { return 'data' in n ? String(n.data) : 'children' in n ? (n.children as DOMNode[]).map(text).join('') : ''; }
function has(node: Element, cls: string) { return (node.attribs['class'] ?? '').split(' ').includes(cls); }
export function ContentPage({ html, page }: { html: string; page: string }) {
  const navigate = useNavigate();
  const search = useRouterState({ select: s => s.location.search });
  const update = (value: Record<string, string | number>) => { void navigate({ search: prev => ({ ...prev, ...value }), resetScroll: false, replace: true }); };
  const nodes = useMemo(() => walk(htmlToDOM(html)), [html]);
  const photos = useMemo(() => nodes.filter(n => has(n, 'gallery__item') || has(n, 'frame')).map(n => { const im = walk(n.children as DOMNode[]).find(x => x.name === 'img'); return { src: im?.attribs['src'] ?? '', title: text(n).trim() || im?.attribs['alt'] || 'Community artwork' }; }), [nodes]);
  const bookPhotos = useMemo(() => nodes.filter(n => n.name === 'img' && n.parent instanceof Element && (has(n.parent, 'book__page') || has(n.parent, 'leaf__front') || has(n.parent, 'leaf__back'))).map(n => ({ src: n.attribs['src'] ?? '', title: n.attribs['alt'] ?? 'Archive page' })), [nodes]);
  const spreadNames = nodes.filter(n => n.name === 'button' && (n.attribs['aria-label'] ?? '').startsWith('Spread ')).map(n => (n.attribs['aria-label'] ?? '').replace(/^Spread \d+: /, ''));
  const spread = Math.max(0, Math.min(5, Number(search['spread'] ?? 0)));
  const [viewer, setViewer] = useState<number | null>(null);
  const [bookViewer, setBookViewer] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [calendar, setCalendar] = useState('all');
  const ep = episodes.find(e => e.id === search['ep']) ?? episodes[0];
  const topicId = String(search['topic'] ?? '');
  const feed = `https://macmsa.com/api/prayer-times.ics${calendar === 'jumuah' ? '?scope=jumuah' : ''}`;
  return <><ReferenceMarkup html={html} replace={(node, children) => {
    const cls = node.attribs['class'] ?? '';
    const props = attributesToProps(node.attribs);
    if (node.name === 'dialog') return null;
    if (page === 'contact') {
      if (has(node,'contact__nudge')) return <ContactFlow key={topicId} topicId={topicId} />;
      if (node.name === 'input' && node.attribs['name'] === 'topic') return <input {...props} checked={topicId === node.attribs['value']} onChange={() => update({ topic: node.attribs['value'] ?? '' })} />;
    }
    if (page === 'events') {
      if (has(node,'cal-filter')) return null;
      if (has(node,'cal')) return <EventSchedule week={Number(search['week'] ?? 4)} audience={String(search['audience'] ?? 'all')} update={v => update(v)} />;
      if (has(node,'cal-days') || has(node,'agenda') || has(node,'week-agenda')) return null;
      if (node.name === 'button' && node.attribs['aria-pressed'] !== undefined) {
        const label = text(node).trim(); const item = contactTopics.find(t => t.label === label);
        const key = item?.id ?? label.toLowerCase().replaceAll(' ', '-');
        return <button {...props} aria-pressed={(search['archive'] ?? 'all') === key} onClick={() => update({ archive: key })}>{children}</button>;
      }
    }
    if (page === 'resources') {
      if (node.name === 'input' && has(node.parent as Element, 'cal-sub__option')) return <input {...props} checked={calendar === node.attribs['value']} onChange={() => { setCalendar(node.attribs['value'] ?? 'all'); setCopied(false); }} />;
      if (node.name === 'a' && (node.attribs['href'] ?? '').includes('calendar.google.com/calendar')) return <a {...props} href={`https://calendar.google.com/calendar/r?cid=${encodeURIComponent(feed.replace('https:', 'webcal:'))}`}>{children}</a>;
      if (node.name === 'a' && (node.attribs['href'] ?? '').startsWith('webcal:')) return <a {...props} href={feed.replace('https:', 'webcal:')}>{children}</a>;
      if (node.name === 'a' && (node.attribs['href'] ?? '').includes('outlook.live.com')) return <a {...props} href={`https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(feed)}&name=MacMSA%20Prayer%20Times`}>{children}</a>;
      if (node.name === 'button' && text(node).includes('Copy link')) return <button {...props} onClick={async () => { try { await navigator.clipboard.writeText(feed); setCopied(true); } catch { setCopied(false); } }}>{copied ? 'Link copied' : children}</button>;
    }
    if (page === 'podcast' && ep) {
      if (has(node, 'pod')) return <div {...props} style={{ '--ep': ep.color.replace('--card:', '').replace(';', '').trim() } as React.CSSProperties}>{children}</div>;
      if (has(node,'pod-now__art')) return <div className={cls}>{playing ? <VideoPlayer id={ep.id} title={ep.title} /> : <button className="pod-now__poster" aria-label={`Play episode ${ep.number}`} onClick={() => setPlaying(true)}><img src={ep.image} alt="" width={1280} height={720} fetchPriority="high" /><span className="pod-now__play">▶</span></button>}</div>;
      if (has(node,'pod-now__title')) return <h2 className={cls}>{ep.title}</h2>;
      if (has(node,'pod-now__guest')) return <p className={cls}>with {ep.meta.split(' · ')[0]}</p>;
      if (has(node,'pod-now__kicker')) return <p className={cls}>Episode {ep.number} · Sep 2026 · {ep.meta.split(' · ')[1]}</p>;
      if (has(node,'pod-play')) return <button {...props} aria-label={`Play episode ${ep.number}`} onClick={() => setPlaying(true)}>{children}</button>;
      if (has(node,'pod-skip')) { const next = has(node,'pod-skip--next'); const target = episodes.find(e => e.number === ep.number + (next ? 1 : -1)); return <button {...props} disabled={!target} onClick={() => { if (target) { update({ ep: target.id }); setPlaying(false); } }}>{children}</button>; }
      if (has(node,'pod-now__yt')) return <a {...props} href={`https://www.youtube.com/watch?v=${ep.id}`}>{children}</a>;
      if (has(node,'pod-grid')) { const list = search['sort'] === 'oldest' ? [...episodes].reverse() : episodes; return <ul className={cls} role="list">{list.map(item => <li key={item.id}><button type="button" className={`pod-card${item.id === ep.id ? ' is-current' : ''}`} style={{ '--card': item.color.replace('--card:', '').replace(';', '').trim() } as React.CSSProperties} aria-current={item.id === ep.id ? true : undefined} onClick={() => { update({ ep: item.id }); setPlaying(false); document.querySelector('.pod-now')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }}><span className="pod-card__art"><img src={item.image} alt="" width={1280} height={720} loading="lazy" /><span className="pod-card__num">Ep {item.number}</span><span className="pod-card__play">▶</span></span><span className="pod-card__title"><span className="visually-hidden">Play episode {item.number}: </span>{item.title}</span><span className="pod-card__meta">{item.meta}</span></button></li>)}</ul>; }
      if (node.name === 'button' && ['Newest','Oldest'].includes(text(node))) { const sort = text(node).toLowerCase(); return <button {...props} aria-pressed={(search['sort'] ?? 'newest') === sort} onClick={() => update({ sort })}>{children}</button>; }
    }
    if (page === 'magazine') {
      if (has(node,'book')) { const left = bookPhotos[spread === 0 ? 0 : spread * 2 + 1] ?? bookPhotos[0]; const right = bookPhotos[spread * 2 + 2] ?? bookPhotos[1]; return <div className="book"><div className="book__spread"><div className="book__page book__page--left book__base">{left && <img src={left.src} alt={left.title} loading="lazy" />}</div><div className="book__page book__page--right book__base">{right && <img src={right.src} alt={right.title} loading="lazy" />}</div><div className="book__gutter" aria-hidden="true" /><button className="book__hit book__hit--left" aria-label="Previous spread" disabled={spread === 0} onClick={() => update({ spread: spread - 1 })} /><button className="book__hit book__hit--right" aria-label="Next spread" disabled={spread === 5} onClick={() => update({ spread: spread + 1 })} /></div></div>; }
      if (has(node,'mag-book__caption')) return <p className={cls} aria-live="polite"><span>Al-Qalam · Archive</span><strong>{spreadNames[spread]}</strong></p>;
      if (node.name === 'button' && ['Previous spread','Next spread'].includes(node.attribs['aria-label'] ?? '')) { const next = node.attribs['aria-label'] === 'Next spread'; return <button {...props} disabled={next ? spread === 5 : spread === 0} onClick={() => update({ spread: spread + (next ? 1 : -1) })}>{children}</button>; }
      if (node.name === 'button' && (node.attribs['aria-label'] ?? '').startsWith('Spread ')) { const i = Number((node.attribs['aria-label'] ?? '').split(' ')[1]?.replace(':', '')) - 1; return <button {...props} aria-current={spread === i ? true : undefined} onClick={() => update({ spread: i })}>{children}</button>; }
      if (node.name === 'button' && /Read this spread up close|Look inside/.test(text(node))) return <button {...props} onClick={() => setBookViewer(spread * 2)}>{children}</button>;
    }
    if (has(node,'frame') || has(node,'gallery__item')) { const im = walk(node.children as DOMNode[]).find(n => n.name === 'img'); const i = photos.findIndex(p => p.src === im?.attribs['src']); return <button {...props} onClick={() => setViewer(i)}>{children}</button>; }
    if (has(node,'lite-yt__poster')) { const im = walk(node.children as DOMNode[]).find(n => n.name === 'img'); const id = im?.attribs['src']?.match(/\/vi\/([^/]+)/)?.[1] ?? '_Pd7qMS88RA'; return playing ? <VideoPlayer id={id} title="MacMSA video" /> : <button {...props} onClick={() => setPlaying(true)}>{children}</button>; }
    if (has(node,'mimc-film__play')) return <button {...props} onClick={() => setPlaying(true)}>{children}</button>;
    if (has(node,'mimc-film__frame') && playing) return <div className="mimc-film__frame is-playing"><p className="copy-film-fallback">Watch the original MIMC film on MacMSA’s YouTube channel.</p><a className="btn btn--light" href="https://www.youtube.com/@TheMacMSA" target="_blank" rel="noreferrer">Open MacMSA on YouTube ↗</a></div>;
    return undefined;
  }} /><ImageViewer items={photos} selected={viewer} onSelect={setViewer} /><ImageViewer items={bookPhotos} selected={bookViewer} onSelect={setBookViewer} /></>;
}
