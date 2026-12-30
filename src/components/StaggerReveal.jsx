import { Children, isValidElement, useEffect, useRef, useState } from 'react';

export default function StaggerReveal({ children, className = '', as = 'div', scrollMotion = false, repeatOnScroll = false }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const Tag = as;

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (repeatOnScroll) {
        setVisible(entry.isIntersecting);
      } else if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [repeatOnScroll]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (!element.querySelector('.card-media img')) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const resetParallax = () => {
      element.querySelectorAll('.card-media img').forEach((image) => image.style.setProperty('--scroll-parallax-y', '0px'));
    };
    const updateParallax = () => {
      if (motionPreference.matches) {
        resetParallax();
        return;
      }
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const viewportHeight = window.innerHeight || 1;
        element.querySelectorAll('.card-media img').forEach((image) => {
          const media = image.parentElement;
          if (!media) return;
          const bounds = media.getBoundingClientRect();
          if (bounds.bottom <= 0 || bounds.top >= viewportHeight) {
            image.style.setProperty('--scroll-parallax-y', '0px');
            return;
          }
          const distanceFromCenter = (bounds.top + bounds.height / 2 - viewportHeight / 2) / viewportHeight;
          const containedMedia = media.classList.contains('event-card-media');
          const maxOffset = containedMedia ? 12 : 24;
          const strength = containedMedia ? 40 : 80;
          const offset = Math.max(-maxOffset, Math.min(maxOffset, -distanceFromCenter * strength));
          image.style.setProperty('--scroll-parallax-y', `${offset.toFixed(2)}px`);
        });
      });
    };
    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        resetParallax();
      } else {
        updateParallax();
      }
    };

    updateParallax();
    window.addEventListener('scroll', updateParallax, { passive: true });
    window.addEventListener('resize', updateParallax);
    const mutationObserver = new MutationObserver(updateParallax);
    mutationObserver.observe(element, { childList: true, subtree: true });
    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateParallax);
      window.removeEventListener('resize', updateParallax);
      mutationObserver.disconnect();
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
    };
  }, []);

  useEffect(() => {
    if (!scrollMotion) return undefined;
    const element = ref.current;
    if (!element) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const getItems = () => [...element.children].filter((child) =>
      child.classList.contains('stagger-reveal-item') && child.firstElementChild?.classList.contains('card'),
    );
    const resetMotion = () => {
      getItems().forEach((item) => {
        item.style.removeProperty('--scroll-card-opacity');
        item.style.removeProperty('--scroll-card-y');
      });
    };
    const updateMotion = () => {
      if (motionPreference.matches) {
        resetMotion();
        return;
      }
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const viewportHeight = window.innerHeight || 1;
        const fadeDistance = Math.min(140, viewportHeight * 0.35, Math.max(48, viewportHeight * 0.16));
        getItems().forEach((item) => {
          const bounds = item.getBoundingClientRect();
          let opacity = 1;
          let offset = 0;
          if (bounds.top > viewportHeight - fadeDistance) {
            const progress = Math.max(0, Math.min(1, (viewportHeight - bounds.top) / fadeDistance));
            opacity = progress;
            offset = 22 * (1 - progress);
          } else if (bounds.top < fadeDistance) {
            const progress = Math.max(0, Math.min(1, (fadeDistance - bounds.top) / (bounds.height + fadeDistance)));
            opacity = 1 - progress;
            offset = -22 * progress;
          }
          item.style.setProperty('--scroll-card-opacity', opacity.toFixed(3));
          item.style.setProperty('--scroll-card-y', `${offset.toFixed(2)}px`);
        });
      });
    };
    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        resetMotion();
      } else {
        updateMotion();
      }
    };

    updateMotion();
    window.addEventListener('scroll', updateMotion, { passive: true });
    window.addEventListener('resize', updateMotion);
    const mutationObserver = new MutationObserver(updateMotion);
    mutationObserver.observe(element, { childList: true });
    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateMotion);
      window.removeEventListener('resize', updateMotion);
      mutationObserver.disconnect();
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      resetMotion();
    };
  }, [scrollMotion]);

  return (
    <Tag
      ref={ref}
      className={`${className} stagger-reveal${visible ? ' is-visible' : ''}${scrollMotion ? ' scroll-motion-reveal' : ''}`}
    >
      {Children.map(children, (child, index) => (
        isValidElement(child) ? (
          <div
            className="stagger-reveal-item"
            style={{ '--reveal-delay': `${Math.min(index, 6) * 65}ms` }}
          >
            {child}
          </div>
        ) : child
      ))}
    </Tag>
  );
}
