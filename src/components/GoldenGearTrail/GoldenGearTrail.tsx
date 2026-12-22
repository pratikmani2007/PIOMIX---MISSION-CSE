import { useEffect, useRef } from 'react';

const MAX_DESKTOP_PARTICLES = 22;
const MAX_MOBILE_PARTICLES = 12;
const MIN_SPAWN_DISTANCE_DESKTOP = 24;
const MIN_SPAWN_DISTANCE_MOBILE = 28;
const MIN_SPAWN_INTERVAL_MS = 38;
const SVG_NS = 'http://www.w3.org/2000/svg';

// Clean 8-tooth mechanical gear path centered in a 24x24 viewBox
const GEAR_PATH =
  'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.066 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z';

function createGearElement(
  x: number,
  y: number,
  dx: number,
  dy: number,
  size: number,
  startRot: number,
  rotDelta: number,
  durationMs: number
): HTMLSpanElement {
  const wrapper = document.createElement('span');
  wrapper.className = 'golden-gear-particle';
  wrapper.style.left = `${x}px`;
  wrapper.style.top = `${y}px`;
  wrapper.style.width = `${size}px`;
  wrapper.style.height = `${size}px`;
  wrapper.style.setProperty('--gear-dx', `${dx.toFixed(1)}px`);
  wrapper.style.setProperty('--gear-dy', `${dy.toFixed(1)}px`);
  wrapper.style.setProperty('--gear-rot-start', `${startRot.toFixed(1)}deg`);
  wrapper.style.setProperty('--gear-rot-end', `${(startRot + rotDelta).toFixed(1)}deg`);
  wrapper.style.setProperty('--gear-duration', `${durationMs}ms`);

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', '#F2C14E');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.display = 'block';

  const outer = document.createElementNS(SVG_NS, 'path');
  outer.setAttribute('d', GEAR_PATH);
  outer.setAttribute('fill-rule', 'evenodd');

  // Inner shaft hole to keep the mechanical cog silhouette crisp even at 8–14px
  const hole = document.createElementNS(SVG_NS, 'circle');
  hole.setAttribute('cx', '12');
  hole.setAttribute('cy', '12');
  hole.setAttribute('r', '3.3');
  hole.setAttribute('fill', '#090B0F');

  svg.appendChild(outer);
  svg.appendChild(hole);
  wrapper.appendChild(svg);

  return wrapper;
}

export function GoldenGearTrail() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastSpawnTime = 0;
    const activeTimers = new Set<number>();

    const clearAllParticles = () => {
      activeTimers.forEach((timerId) => window.clearTimeout(timerId));
      activeTimers.clear();
      while (layer.firstChild) {
        layer.removeChild(layer.firstChild);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        clearAllParticles();
      }
    };

    const getMaxParticles = (isTouch: boolean) =>
      isTouch || window.innerWidth < 768 ? MAX_MOBILE_PARTICLES : MAX_DESKTOP_PARTICLES;

    const spawnGear = (
      x: number,
      y: number,
      driftX: number,
      driftY: number,
      isTouch: boolean
    ) => {
      if (reducedMotion) return;

      const maxActive = getMaxParticles(isTouch);
      while (layer.childElementCount >= maxActive && layer.firstChild) {
        layer.removeChild(layer.firstChild);
      }

      const size = Math.round(8 + Math.random() * 6); // 8px to 14px
      const startRot = Math.random() * 360;
      const direction = Math.random() < 0.5 ? -1 : 1;
      const rotDelta = direction * (70 + Math.random() * 110);
      const durationMs = Math.round(720 + Math.random() * 440); // ~720–1160ms

      const el = createGearElement(x, y, driftX, driftY, size, startRot, rotDelta, durationMs);

      let removed = false;
      const remove = () => {
        if (removed) return;
        removed = true;
        if (el.parentNode === layer) {
          layer.removeChild(el);
        }
      };

      const timerId = window.setTimeout(() => {
        activeTimers.delete(timerId);
        remove();
      }, durationMs + 60);

      activeTimers.add(timerId);
      el.addEventListener('animationend', () => {
        window.clearTimeout(timerId);
        activeTimers.delete(timerId);
        remove();
      }, { once: true });

      layer.appendChild(el);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;

      const isTouch = event.pointerType === 'touch';
      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;

      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      const minDist = isTouch ? MIN_SPAWN_DISTANCE_MOBILE : MIN_SPAWN_DISTANCE_DESKTOP;

      if (dist < minDist || now - lastSpawnTime < MIN_SPAWN_INTERVAL_MS) {
        return;
      }

      // Position slightly behind the pointer trajectory with subtle organic jitter
      const nx = dist > 0 ? dx / dist : 0;
      const ny = dist > 0 ? dy / dist : 0;
      const trailOffset = isTouch ? 6 : 12;
      const jitterX = (Math.random() - 0.5) * 10;
      const jitterY = (Math.random() - 0.5) * 10;

      const spawnX = x - nx * trailOffset + jitterX;
      const spawnY = y - ny * trailOffset + jitterY;
      const driftX = (Math.random() - 0.5) * 14 - nx * 4;
      const driftY = (Math.random() - 0.5) * 14 - ny * 4;

      spawnGear(spawnX, spawnY, driftX, driftY, isTouch);
      lastX = x;
      lastY = y;
      lastSpawnTime = now;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;

      const isTouch = event.pointerType === 'touch' || event.pointerType === 'pen';
      const x = event.clientX;
      const y = event.clientY;

      // Reset trail anchor so subsequent dragging spawns smoothly from the touch point
      lastX = x;
      lastY = y;
      lastSpawnTime = performance.now();

      if (isTouch) {
        // Gentle radial burst of 3–4 tiny golden gears around the tap location
        const count = 3 + (Math.random() < 0.5 ? 1 : 0);
        const baseAngle = Math.random() * Math.PI * 2;
        for (let i = 0; i < count; i += 1) {
          const angle = baseAngle + (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
          const radius = 8 + Math.random() * 8;
          const driftDist = 10 + Math.random() * 10;
          spawnGear(
            x + Math.cos(angle) * radius,
            y + Math.sin(angle) * radius,
            Math.cos(angle) * driftDist,
            Math.sin(angle) * driftDist,
            true
          );
        }
      }
    };

    const handlePointerLeave = () => {
      lastX = null;
      lastY = null;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
      clearAllParticles();
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="no-print golden-gear-layer pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    />
  );
}
