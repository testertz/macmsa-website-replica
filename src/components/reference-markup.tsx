import parse, { domToReact, attributesToProps, Element, type DOMNode, type HTMLReactParserOptions } from 'html-react-parser';
import { Link, useRouterState, useHydrated } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import shared from '@/content/shared.json';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function ReferenceMarkup({ html, replace }: { html: string; replace?: (node: Element, children: ReactNode) => ReactNode | undefined }) {
  const options: HTMLReactParserOptions = { replace(node) {
    if (!(node instanceof Element)) return;
    const children = () => domToReact(node.children as DOMNode[], options);
    const custom = replace?.(node, children());
    if (custom !== undefined) return <>{custom}</>;
    if (node.name === 'script') return <></>;
    if (node.name === 'a' && node.attribs['href']?.startsWith('/') && !node.attribs['href']?.startsWith('/__l5e/') && !/\.[a-z]{2,5}(?:[?#]|$)/i.test(node.attribs['href'] ?? '')) {
      const href = node.attribs['href'] ?? '/';
      const [base, hash] = href.split('#');
      const [path, query] = (base ?? '/').split('?');
      const search = Object.fromEntries(new URLSearchParams(query));
      const props = attributesToProps(node.attribs);
      delete props['href']; delete props['ref'];
      return <Link {...props} to={path || '/'} search={search} {...(hash ? { hash } : {})}>{children()}</Link>;
    }
    if (node.name === 'img') {
      const props = attributesToProps(node.attribs);
      if (node.attribs['loading'] !== 'lazy') props['fetchPriority'] = 'high';
      return <img {...props} />;
    }
    return;
  }};
  return <>{parse(html, options)}</>;
}

export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const [prayer, setPrayer] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  const hydrated = useHydrated();
  useEffect(() => { setMenu(false); setPrayer(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const panel = document.getElementById('mobile-menu');
    const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
    const links = Array.from(panel?.querySelectorAll<HTMLElement>('a,button') ?? []);
    links[0]?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenu(false); toggle?.focus(); }
      if (e.key === 'Tab') {
        const first = links[0], last = links.at(-1);
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = old; document.removeEventListener('keydown', key); };
  }, [menu]);
  return <ReferenceMarkup html={shared.header} replace={(node, children) => {
    const cls = node.attribs['class'] ?? '';
    const props = attributesToProps(node.attribs);
    if (cls === 'site-header') return <header className={`site-header${menu ? ' is-open' : ''}`}>{children}</header>;
    if (cls.includes('menu-toggle')) return <button {...props} data-testid={hydrated ? 'ready-menu' : undefined} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <span>Close menu</span> : children}</button>;
    if (cls === 'mobile-menu') return <div {...props} hidden={!menu}>{children}</div>;
    if (cls === 'prayer-pill__button') return <button {...props} aria-expanded={prayer} onClick={() => setPrayer(!prayer)}>{children}</button>;
    if (cls === 'prayer-pill__panel') return <div {...props} hidden={!prayer} onKeyDown={e => e.key === 'Escape' && setPrayer(false)}>{children}</div>;
    return undefined;
  }} />;
}
export function SiteFooter() { return <ReferenceMarkup html={shared.footer} />; }
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const scroll = () => setVisible(window.scrollY > 700); window.addEventListener('scroll', scroll, { passive: true }); return () => window.removeEventListener('scroll', scroll); }, []);
  return visible ? <button className="copy-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button> : null;
}
export function ImageViewer({ items, selected, onSelect }: { items: { src: string; title: string }[]; selected: number | null; onSelect: (index: number | null) => void }) {
  const item = selected === null ? undefined : items[selected];
  return <Dialog open={item !== undefined} onOpenChange={open => !open && onSelect(null)}><DialogContent className="reference-viewer"><DialogTitle>{item?.title ?? 'Photo'}</DialogTitle><DialogDescription>Use the arrows to browse, or close to return.</DialogDescription>{item && <img src={item.src} alt={item.title} />}{selected !== null && items.length > 1 && <div className="cluster"><button className="btn btn--ghost" onClick={() => onSelect((selected - 1 + items.length) % items.length)}>Previous photo</button><span>{selected + 1} / {items.length}</span><button className="btn btn--ghost" onClick={() => onSelect((selected + 1) % items.length)}>Next photo</button></div>}</DialogContent></Dialog>;
}
export function VideoPlayer({ id, title }: { id: string; title: string }) { return <iframe className="reference-video" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />; }
