import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';

@Component({
  selector: 'app-pointer-trail',
  host: { 'aria-hidden': 'true' },
  template: '<svg #canvas focusable="false"></svg>',
  styles: `
    :host { position:fixed; inset:0; pointer-events:none; z-index:8; mix-blend-mode:difference }
    svg { width:100%; height:100%; display:block; fill:none; stroke:white; stroke-linecap:round }
    @media print, (forced-colors:active) { :host { display:none } }
  `
})
export class PointerTrail {
  private readonly canvas = viewChild.required<ElementRef<SVGSVGElement>>('canvas');
  private readonly lifetime = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const svg = this.canvas().nativeElement;
      const allowed = matchMedia('(forced-colors:none)');
      const samples: { x:number; y:number; time:number }[] = [];
      const lines = Array.from({ length:24 }, () => {
        const path = document.createElementNS('http://www.w3.org/2000/svg','path');
        svg.append(path);
        return path;
      });
      let frame = 0;
      const lifetime = 175;
      const reset = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        samples.length = 0;
        svg.style.opacity = '0';
      };
      const render = (now:number) => {
        while (samples.length && now - samples[0].time >= lifetime) samples.shift();
        if (samples.length < 2) { reset(); return; }
        const last = samples[samples.length - 1];
        svg.style.opacity = String(Math.min(1, (lifetime - (now - last.time)) / 90));
        for (let i = 0; i < lines.length; i++) {
          const path = lines[i];
          const a = samples[i], b = samples[i + 1];
          if (!b) { path.removeAttribute('d'); continue; }
          const next = samples[i + 2] ?? b;
          const x = i === 0 ? a.x : (a.x + b.x) / 2;
          const y = i === 0 ? a.y : (a.y + b.y) / 2;
          path.setAttribute('d', `M ${x} ${y} Q ${b.x} ${b.y} ${(b.x + next.x)/2} ${(b.y + next.y)/2}`);
          path.setAttribute('stroke-width', String(.5 + 5 * (i + 1) / (samples.length - 1)));
        }
        frame = requestAnimationFrame(render);
      };
      const listeners = new AbortController();
      const options = { passive:true, signal:listeners.signal };
      document.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || !allowed.matches) { reset(); return; }
        samples.push({ x:event.clientX, y:event.clientY, time:performance.now() });
        if (samples.length > lines.length + 1) samples.shift();
        if (samples.length > 1 && !frame) frame = requestAnimationFrame(render);
      }, options);
      document.addEventListener('pointerout', event => { if (!event.relatedTarget) reset(); }, options);
      document.addEventListener('pointercancel', reset, options);
      document.addEventListener('keydown', reset, options);
      document.addEventListener('visibilitychange', reset, options);
      window.addEventListener('blur', reset, options);
      allowed.addEventListener('change', reset, options);
      this.lifetime.onDestroy(() => { listeners.abort(); reset(); });
    });
  }
}
