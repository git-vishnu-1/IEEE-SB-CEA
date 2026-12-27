import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const close = () => setOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
  }, [theme]);

  const toggleTheme = (event) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !document.startViewTransition) {
      setTheme(next);
      return;
    }

    const root = document.documentElement;
    const button = event.currentTarget;
    const originRect = button.getBoundingClientRect();
    const x = originRect.left + originRect.width / 2;
    const y = originRect.top + originRect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty('--theme-spread-x', `${x}px`);
    root.style.setProperty('--theme-spread-y', `${y}px`);
    root.style.setProperty('--theme-spread-radius', `${radius}px`);

    const transition = document.startViewTransition(() => {
      root.dataset.theme = next;
      root.style.colorScheme = next;
      setTheme(next);
    });
    transition.ready.catch(() => undefined);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" onClick={close}>
          <picture className="brand-logo">
            <source media="(prefers-color-scheme: dark)" srcSet="/assets/logos/IEEE%20SB%20CEA%20WHITE.png" />
            <img src="/assets/logos/IEEE SB CEA Black.png" alt="IEEE SB CEA" className="cea-logo cea-logo-light" />
          </picture>
          <picture className="brand-logo cea-logo-dark-picture">
            <img src="/assets/logos/IEEE SB CEA WHITE.png" alt="" className="cea-logo cea-logo-dark" />
          </picture>
          <span>EST. 2000</span>
        </NavLink>
        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          type="button"
          aria-label="Toggle Menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span /><span />
        </button>
        <div className="header-actions">
          <nav className={`nav-links ${open ? 'open' : ''}`} id="nav-links">
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/execom" onClick={close}>Execom</NavLink>
            <NavLink to="/events" onClick={close}>Events</NavLink>
            <NavLink to="/achievements" onClick={close}>Achievements</NavLink>
            <NavLink to="/resources" onClick={close}>Resources</NavLink>
            <a href="https://ieeesbcea.com" target="_blank" rel="noreferrer">Archive ↗</a>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </div>
    </header>
  );
}
