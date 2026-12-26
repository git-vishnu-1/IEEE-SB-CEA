import { Children, isValidElement, useEffect, useRef } from 'react';

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smoothStep = (value) => value * value * (3 - (2 * value));

export default function StaggerReveal({ children, className = '', as = 'div' }) {
  const ref = useRef(null);
  const Tag = as;

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const enterStart = viewportHeight * 1.08;
      const enterEnd = viewportHeight * 0.42;
      const exitStart = viewportHeight * 0.28;
      const exitEnd = viewportHeight * -0.18;
      const items = element.querySelectorAll('.stagger-reveal-item');
      const gridColumns = getComputedStyle(element).gridTemplateColumns
        .split(' ')
        .filter(Boolean).length || 1;

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        let progress = 1;
        const isLeaving = rect.top < exitStart;
        if (isLeaving) {
          progress = clamp01((rect.top - exitEnd) / (exitStart - exitEnd));
          const exitOffset = Math.min(0.7, index * 0.055);
          progress = smoothStep(clamp01((progress - exitOffset) / (1 - exitOffset)));
        } else if (rect.top > enterEnd) {
          progress = clamp01((enterStart - rect.top) / (enterStart - enterEnd));
          const column = index % gridColumns;
          const entranceOffset = column * 0.14;
          progress = smoothStep(clamp01((progress - entranceOffset) / (1 - entranceOffset)));
        } else {
          progress = 1;
        }
        item.style.opacity = progress.toFixed(3);
        item.style.transform = `translate3d(0, ${(28 * (1 - progress)).toFixed(2)}px, 0) scale(${(0.94 + (0.06 * progress)).toFixed(3)})`;
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Tag ref={ref} className={`${className} stagger-reveal`}>
      {Children.map(children, (child, index) => (
        isValidElement(child) ? (
          <div className="stagger-reveal-item" style={{ '--reveal-index': index }}>
            {child}
          </div>
        ) : child
      ))}
    </Tag>
  );
}
