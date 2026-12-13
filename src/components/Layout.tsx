import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { NAV, SECTIONS } from '../data/site';
import { Link } from '../lib/router';
import { ArrowUp, ArrowUpRight } from './Icons';

export function Nav({ section }: { section: string }) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [section]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <Link to="/" className="logo" aria-label="Rahat Shahriar Reyad — home" aria-current={section === '' ? 'page' : undefined}>
            rahat<span>/</span>reyad
          </Link>
          <nav aria-label="Sections" className="nav-links">
            {NAV.map((n) => (
              <Link key={n.id} to={`/${n.id}`} aria-current={section === n.id ? 'page' : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <Link to="/contact" className={`btn btn-sm ${section === 'contact' ? 'btn-solid' : 'btn-ghost'}`} aria-current={section === 'contact' ? 'page' : undefined}>
              Contact
            </Link>
            <button className="menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
              <span />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} hidden={!open}>
        <Link to="/" aria-current={section === '' ? 'page' : undefined}>
          Home <small>00</small>
        </Link>
        {SECTIONS.map((n) => (
          <Link key={n.id} to={`/${n.id}`} aria-current={section === n.id ? 'page' : undefined}>
            {n.label}
            <small>{n.index}</small>
          </Link>
        ))}
      </div>
    </>
  );
}

export function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={`to-top ${show ? 'show' : ''}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp />
    </button>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span className="mono">© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
        <nav aria-label="Elsewhere">
          <a className="mono" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={11} /></a>
          <a className="mono" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={11} /></a>
          <a className="mono" href={`mailto:${profile.email}`}>Email</a>
          <a className="mono" href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </nav>
      </div>
    </footer>
  );
}
