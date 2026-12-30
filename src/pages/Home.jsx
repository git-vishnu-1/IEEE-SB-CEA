import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import ThemedLogo from '../components/ThemedLogo';
import StaggerReveal from '../components/StaggerReveal';
import HeroBackdrop from '../components/HeroBackdrop';

function useReveal(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.22 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  });
  return visible;
}

function CountUp({ target, suffix = '', start = 0, active = false }) {
  const ref = useRef(null);
  const [value, setValue] = useState(start);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return undefined;
    }
    if (!active) return undefined;
    const duration = 900;
    const began = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - began) / duration, 1);
      setValue(Math.round(start + (target - start) * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, start]);
  return <strong ref={ref}>{value}{suffix}</strong>;
}

function TypeTitle({ text, active = false }) {
  const [shown, setShown] = useState('');
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text);
      return undefined;
    }
    if (!active) return undefined;
    setShown('');
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setShown(text.slice(0, index));
      if (index >= text.length) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, [active, text]);
  return <h3 ref={ref}>{shown}<span className="type-caret" aria-hidden="true" /></h3>;
}

function YearTicker() {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setYear(2000);
      return undefined;
    }
    const timer = setTimeout(() => {
      let current = 2026;
      const interval = setInterval(() => {
        current -= 1;
        setYear(current);
        if (current <= 2000) clearInterval(interval);
      }, 28);
      return () => clearInterval(interval);
    }, 850);
    return () => clearTimeout(timer);
  }, []);
  return <div className="year-ticker" aria-label={`Established ${year}`}>{year}</div>;
}

function HighlightsCarousel({ events }) {
  const viewportRef = useRef(null);
  const scrollTimerRef = useRef(null);
  const [startIndex, setStartIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(() => {
    if (window.matchMedia('(max-width: 600px)').matches) return 1;
    return window.matchMedia('(max-width: 900px)').matches ? 2 : 3;
  });
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const highlightEvents = (events || []).filter((event) => event.highlight);
  const maxStart = Math.max(0, highlightEvents.length - slidesPerView);

  useEffect(() => {
    const compact = window.matchMedia('(max-width: 600px)');
    const medium = window.matchMedia('(max-width: 900px)');
    const updateSlidesPerView = () => setSlidesPerView(compact.matches ? 1 : medium.matches ? 2 : 3);
    updateSlidesPerView();
    compact.addEventListener('change', updateSlidesPerView);
    medium.addEventListener('change', updateSlidesPerView);
    return () => {
      compact.removeEventListener('change', updateSlidesPerView);
      medium.removeEventListener('change', updateSlidesPerView);
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setStartIndex((current) => Math.min(current, maxStart));
  }, [maxStart]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const card = viewport?.firstElementChild?.children[startIndex];
    if (viewport && card) {
      viewport.scrollTo({ left: card.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [startIndex, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || hovered || focused || userPaused || highlightEvents.length <= slidesPerView) return undefined;
    const timer = window.setTimeout(() => {
      setStartIndex((current) => current >= maxStart ? 0 : Math.min(current + slidesPerView, maxStart));
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [focused, hovered, maxStart, reducedMotion, slidesPerView, startIndex, userPaused, highlightEvents.length]);

  useEffect(() => () => window.clearTimeout(scrollTimerRef.current), []);

  const handleScroll = () => {
    window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const cards = [...(viewport.firstElementChild?.children || [])];
      if (!cards.length) return;
      const nearest = cards.reduce((bestIndex, card, index) => (
        Math.abs(card.offsetLeft - viewport.scrollLeft) < Math.abs(cards[bestIndex].offsetLeft - viewport.scrollLeft)
          ? index
          : bestIndex
      ), 0);
      setStartIndex(Math.min(nearest, maxStart));
    }, 120);
  };

  const previous = () => setStartIndex((current) => current === 0 ? maxStart : Math.max(0, current - slidesPerView));
  const next = () => setStartIndex((current) => current >= maxStart ? 0 : Math.min(current + slidesPerView, maxStart));
  const rangeEnd = Math.min(highlightEvents.length, startIndex + slidesPerView);

  return (
    <section
      className="highlights-wheel"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) setFocused(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="container">
        <StaggerReveal className="section-heading-reveal">
          <div className="section-head">
          <h2>Highlights</h2>
          <Link to="/achievements" className="mono">All achievements →</Link>
          </div>
        </StaggerReveal>
        <div className="highlights-toolbar">
          <div className="wheel-meta mono" aria-live="polite">
            {highlightEvents.length ? `${String(startIndex + 1).padStart(2, '0')}—${String(rangeEnd).padStart(2, '0')} of ${String(highlightEvents.length).padStart(2, '0')}` : 'No highlights yet'}
          </div>
          {highlightEvents.length > slidesPerView && (
            <div className="highlights-controls">
              <button type="button" className="carousel-button" onClick={previous} aria-label="Previous highlights">←</button>
              <button
                type="button"
                className="carousel-button autoplay-toggle"
                aria-label={userPaused ? 'Play automatic highlights' : 'Pause automatic highlights'}
                aria-pressed={userPaused}
                onClick={() => {
                  setUserPaused((paused) => !paused);
                  setFocused(false);
                }}
              >
                {userPaused ? 'Play' : 'Pause'}
              </button>
              <button type="button" className="carousel-button" onClick={next} aria-label="Next highlights">→</button>
            </div>
          )}
        </div>
        <div className="highlights-viewport" ref={viewportRef} onScroll={handleScroll}>
          <div className="highlights-track">
            {highlightEvents.map((event, index) => (
              <Link className="card event-card-link" to={`/events/${event.id}`} key={event.id} aria-roledescription="slide" aria-label={`${event.title}, ${index + 1} of ${highlightEvents.length}`}>
                <div className="card-media event-card-media">{event.image && <img src={event.image} alt="" />}</div>
                <div className="card-body">
                  <div className="card-meta"><span>{event.society}</span><span>{event.date}</span></div>
                  <h3 className="card-title">{event.title}</h3>
                  <p className="card-desc">{event.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutReveal() {
  const sectionRef = useRef(null);
  const identityRef = useRef(null);
  const copyRef = useRef(null);
  const [progress, setProgress] = useState(0);
  // Adjust this to move the fully zoomed-out identity cards left/right.
  const identityFinalOffsetVw = -18;
  const isCompact = window.matchMedia('(max-width: 1100px)').matches;
  const detailsStartProgress = isCompact ? 0 : 0.99;
  const detailsActive = progress >= detailsStartProgress;
  useEffect(() => {
    const section = sectionRef.current;
    const update = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const usable = Math.max(section.offsetHeight - window.innerHeight, 1);
      setProgress(Math.min(1, Math.max(0, -rect.top / usable)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (identityRef.current) {
      if (isCompact) {
        identityRef.current.style.transform = 'none';
      } else {
        const scale = 1.12 - progress * 0.34;
        identityRef.current.style.transform = `translate(-50%, -50%) translateX(${progress * identityFinalOffsetVw}vw) scale(${scale})`;
      }
    }
    if (copyRef.current) {
      if (isCompact) {
        copyRef.current.style.opacity = '1';
        copyRef.current.style.transform = 'none';
      } else {
        const copyProgress = progress >= detailsStartProgress ? 1 : 0;
        copyRef.current.style.opacity = String(copyProgress);
        copyRef.current.style.transform = `translateY(-50%) translateX(${copyProgress ? 0 : 20}px)`;
      }
    }
  }, [progress, identityFinalOffsetVw, detailsStartProgress, isCompact]);

  return (
    <section className="about-reveal" ref={sectionRef}>
      <div className="about-reveal-sticky">
        <div className="container">
          <StaggerReveal className="section-heading-reveal"><div className="section-head"><h2>About the Branch</h2></div></StaggerReveal>
          <div className="about-reveal-stage">
            <div className="about-main" ref={copyRef}>
              <span className="mono">IEEE SB CEA</span>
              <span className={`about-accent ${detailsActive ? 'is-active' : ''}`} aria-hidden="true" />
              <TypeTitle text="25+ years of chapter activity" active={detailsActive} />
              <p className={detailsActive ? 'is-active' : ''}>Formed on 29 February 2000, IEEE Student Branch College of Engineering Adoor started with 25 members and grew into one of the oldest active student branches in IEEE Region 10.</p>
              <div className="stat-row">
                <div><CountUp target={300} suffix="+" active={detailsActive}/><span className="mono">Members</span></div>
                <div><CountUp target={8} active={detailsActive}/><span className="mono">Chapters</span></div>
                <div><CountUp target={1} suffix="st" active={detailsActive}/><span className="mono">In Pathanamthitta</span></div>
              </div>
            </div>
            <div className="about-identity-row" ref={identityRef}>
              <figure className="identity-cell is-photo">
                <span className="identity-label mono">Host Institution</span>
                <div className="identity-photo-wrap"><img src="/assets/college.jpeg" alt="College of Engineering Adoor campus" /></div>
                <figcaption>College of Engineering Adoor</figcaption>
              </figure>
              <figure className="identity-cell">
                <span className="identity-label mono">Student Branch</span>
                <div className="identity-logo-wrap">
                  <picture className="cea-theme-logo"><img src="/assets/logos/IEEE SB CEA Black.png" alt="IEEE Student Branch College of Engineering Adoor" className="cea-logo cea-logo-light" /></picture>
                  <picture className="cea-theme-logo cea-theme-logo-dark"><img src="/assets/logos/IEEE SB CEA WHITE.png" alt="" className="cea-logo cea-logo-dark" /></picture>
                </div>
                <figcaption>Est. 2000 · Pathanamthitta</figcaption>
              </figure>
              <figure className="identity-cell">
                <span className="identity-label mono">Parent Organization</span>
                <div className="identity-logo-wrap"><ThemedLogo source="/assets/logos/IEEE Black.png" alt="IEEE" /></div>
                <figcaption>IEEE Kerala Section · Asia-Pacific</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollLeadership({ term }) {
  const leaders = useApi(() => api.execomTerm(term));
  const rolePriority = (member) => {
    const role = (member.role || '').toLowerCase();
    if (role.includes('counselor')) return 0;
    if (role.includes('chairperson') && !role.includes('vice')) return 1;
    if (role.includes('vice')) return 2;
    return 3;
  };
  const featured = (leaders.data?.groups?.flatMap((group) => group.members).filter((member) => member.featuredOnHome) || [])
    .sort((a, b) => rolePriority(a) - rolePriority(b));
  if (!featured.length) return <Loading />;
  return (
    <section className="leaders-scroll">
      <div className="leaders-scroll-sticky">
        <div className="container">
          <StaggerReveal className="section-heading-reveal"><div className="section-head"><h2>Branch Leadership</h2></div></StaggerReveal>
          <StaggerReveal className="featured-leaders">
            {featured.slice(0, 3).map((member) => (
              <article className="card" key={member.name}>
                <div className="card-media square">{member.photo && <img src={member.photo} alt={member.name} />}</div>
                <div className="card-body"><div className="card-meta"><span>{member.role}</span></div><h3 className="card-title">{member.name}</h3></div>
              </article>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}

function ScrollChapters({ chapters }) {
  return (
    <section className="chapters-scroll">
      <div className="chapters-scroll-sticky">
        <div className="container">
          <StaggerReveal className="section-heading-reveal"><div className="section-head"><h2>Chapters</h2></div></StaggerReveal>
          <StaggerReveal className="chapters-grid" repeatOnScroll>
            {chapters.map((chapter) => (
              <Link to={`/chapters/${chapter.id}`} className="chapter-card" key={chapter.id}>
                <div className="chapter-logo-box"><ThemedLogo source={chapter.logo} alt={chapter.name} /></div>
                <span className="mono">{chapter.id}</span>
                <h4>{chapter.name}</h4>
              </Link>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const events = useApi(api.events);
  const chapters = useApi(api.chapters);
  const execomIndex = useApi(api.execomIndex);
  const heroRef = useRef(null);
  const term = execomIndex.data?.current;

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollOffset = motionPreference.matches ? 0 : Math.min(window.scrollY * 0.3, 120);
        heroRef.current?.style.setProperty('--hero-parallax', `${scrollOffset}px`);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    motionPreference.addEventListener('change', update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      motionPreference.removeEventListener('change', update);
    };
  }, []);

  return (
    <>
      <section className="hero" ref={heroRef}>
        <HeroBackdrop />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="mono hero-eyebrow">College of Engineering Adoor • IEEE Kerala Section • IEEE Asia-Pacific</span>
            <h1>Student-led engineering, talks, and workshops since <YearTicker/></h1>
            <p>The first IEEE Student Branch established in Pathanamthitta district. Active technical societies covering power, computing, robotics, and education.</p>
            <div className="hero-actions">
              <Link to="/events" className="btn btn-primary">View Events</Link>
              <Link to="/execom" className="btn">Execom</Link>
            </div>
          </div>
          <div className="hero-visual">
            <picture className="cea-theme-logo"><img src="/assets/logos/IEEE SB CEA Black.png" alt="IEEE SB CEA Logo" className="cea-logo cea-logo-light" /></picture>
            <picture className="cea-theme-logo cea-theme-logo-dark"><img src="/assets/logos/IEEE SB CEA WHITE.png" alt="" className="cea-logo cea-logo-dark" /></picture>
          </div>
        </div>
      </section>

      {events.loading ? <section><div className="container"><Loading /></div></section> : events.error ? <section><div className="container"><ErrorState error={events.error} /></div></section> : <HighlightsCarousel events={events.data} />}

      <AboutReveal />

      {term && <ScrollLeadership term={term} />}

      {chapters.loading ? <section><div className="container"><Loading /></div></section> : chapters.error ? <section><div className="container"><ErrorState error={chapters.error} /></div></section> : <ScrollChapters chapters={chapters.data || []} />}
    </>
  );
}
