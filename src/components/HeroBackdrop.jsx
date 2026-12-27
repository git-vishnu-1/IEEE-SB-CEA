import { useEffect, useRef } from 'react';

export default function HeroBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !section || !context) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    let elapsed = 0;
    let previousTime = 0;

    const resize = () => {
      const bounds = section.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(performance.now());
    };

    const draw = (time = 0) => {
      if (!width || !height) return;
      if (previousTime && !motionPreference.matches) {
        elapsed += Math.min(time - previousTime, 40);
      }
      previousTime = time;
      context.clearRect(0, 0, width, height);
      const color = getComputedStyle(canvas).getPropertyValue('--ieee-blue').trim() || '#72b9dc';
      const motionTime = motionPreference.matches ? 0 : elapsed * 0.001;
      const waves = [
        { level: 0.18, amplitude: 0.042, frequency: 0.009, speed: 0.9, opacity: 0.16 },
        { level: 0.34, amplitude: 0.068, frequency: 0.006, speed: -0.62, opacity: 0.12 },
        { level: 0.52, amplitude: 0.052, frequency: 0.008, speed: 0.74, opacity: 0.18 },
        { level: 0.71, amplitude: 0.074, frequency: 0.005, speed: -0.48, opacity: 0.12 },
        { level: 0.88, amplitude: 0.04, frequency: 0.01, speed: 0.58, opacity: 0.16 },
      ];
      const step = Math.max(5, width / 210);

      waves.forEach((wave, index) => {
        context.globalAlpha = wave.opacity;
        context.strokeStyle = color;
        context.lineWidth = index === 2 ? 1.6 : 1.1;
        context.shadowColor = color;
        context.shadowBlur = index === 2 ? 9 : 4;
        context.beginPath();

        for (let x = -step; x <= width + step; x += step) {
          const baseline = height * wave.level;
          const phase = x * wave.frequency + motionTime * wave.speed + index * 1.7;
          let y = baseline
            + Math.sin(phase) * height * wave.amplitude
            + Math.sin(phase * 0.46 + motionTime * 0.35) * height * wave.amplitude * 0.38;

          if (pointer.active && !motionPreference.matches) {
            const distanceX = x - pointer.x;
            const distanceY = baseline - pointer.y;
            const distance = Math.hypot(distanceX, distanceY);
            const influence = Math.exp(-(distance * distance) / (2 * 175 * 175));
            y += Math.sin(distance / 24 - motionTime * 2) * 24 * influence;
          }

          if (x <= 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }

        context.stroke();
      });

      if (pointer.active && !motionPreference.matches) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 170);
        glow.addColorStop(0, `${color}18`);
        glow.addColorStop(1, `${color}00`);
        context.globalAlpha = 0.55;
        context.shadowBlur = 0;
        context.fillStyle = glow;
        context.beginPath();
        context.arc(pointer.x, pointer.y, 170, 0, Math.PI * 2);
        context.fill();
      }

      context.shadowBlur = 0;
      context.globalAlpha = 1;
    };

    const animate = (time) => {
      draw(time);
      if (!motionPreference.matches && !document.hidden) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const startAnimation = () => {
      window.cancelAnimationFrame(frame);
      previousTime = 0;
      elapsed = 0;
      if (motionPreference.matches) {
        draw();
      } else if (!document.hidden) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (event) => {
      const bounds = section.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
    };
    const clearPointer = () => {
      pointer.active = false;
    };
    const handleVisibilityChange = () => {
      if (document.hidden) window.cancelAnimationFrame(frame);
      else startAnimation();
    };
    const observer = new ResizeObserver(resize);

    observer.observe(section);
    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerdown', handlePointerMove);
    section.addEventListener('pointerup', clearPointer);
    section.addEventListener('pointercancel', clearPointer);
    section.addEventListener('pointerleave', clearPointer);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionPreference.addEventListener('change', startAnimation);
    resize();
    startAnimation();

    return () => {
      observer.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerdown', handlePointerMove);
      section.removeEventListener('pointerup', clearPointer);
      section.removeEventListener('pointercancel', clearPointer);
      section.removeEventListener('pointerleave', clearPointer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionPreference.removeEventListener('change', startAnimation);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas className="hero-backdrop" ref={canvasRef} aria-hidden="true" />;
}
