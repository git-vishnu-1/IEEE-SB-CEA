import { Children, isValidElement, useEffect, useRef, useState } from 'react';

export default function StaggerReveal({ children, className = '', as = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const Tag = as;

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <Tag ref={ref} className={`${className} stagger-reveal${visible ? ' is-visible' : ''}`}>
      {Children.map(children, (child, index) => (
        isValidElement(child) ? (
          <div className="stagger-reveal-item" style={{ '--reveal-delay': `${Math.min(index, 6) * 65}ms` }}>
            {child}
          </div>
        ) : child
      ))}
    </Tag>
  );
}
