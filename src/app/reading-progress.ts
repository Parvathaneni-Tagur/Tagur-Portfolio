import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-reading-progress',
  template: `
    <div class="meter" role="progressbar" aria-label="Page progress"
         aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="percent()"
         [style.--progress]="fraction() * 100 + '%'">
      <span class="fill"></span>
      <span class="label" aria-hidden="true">{{ percent() }}%</span>
    </div>`,
  styles: `
    :host { display:block }
    .meter {
      --badge:3.55rem;
      position:relative; width:min(1160px,90%); height:1.8rem;
      margin:0 auto .25rem; isolation:isolate;
    }
    .meter::before, .fill {
      position:absolute; left:0; top:calc(50% - 2px); height:4px; border-radius:4px;
    }
    .meter::before { content:''; width:100%; background:var(--line) }
    .meter::after {
      content:''; position:absolute; inset:calc(50% + 4px) 0 auto; height:3px;
      background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 5%);
    }
    .fill {
      width:var(--progress);
      background:linear-gradient(90deg,var(--edge),var(--green) 80%);
      box-shadow:0 0 6px color-mix(in srgb,var(--green) 30%,transparent);
    }
    .label {
      position:absolute; top:50%; z-index:1;
      left:clamp(0px,calc(var(--progress) - var(--badge) / 2),calc(100% - var(--badge)));
      transform:translateY(-50%); width:var(--badge); height:1.42rem;
      display:flex; justify-content:center; align-items:center; gap:.3rem;
      border:1px solid var(--green); border-radius:1rem;
      background:var(--panel); color:var(--ink);
      box-shadow:0 0 0 2px var(--paper);
      font:600 .75rem/1 var(--mono); font-variant-numeric:tabular-nums;
    }
    .label::before {
      content:''; width:.32rem; height:.32rem; border-radius:50%; background:var(--edge);
    }
    @media (forced-colors:active) {
      .meter::before { background:GrayText; forced-color-adjust:none }
      .fill { background:Highlight; forced-color-adjust:none }
      .label { border-color:CanvasText }
    }
    @media (prefers-reduced-motion:no-preference) {
      .fill { transition:width 120ms ease-out }
      .label { transition:left 120ms ease-out }
    }
    @media print { :host { display:none } }
  `
})
export class ReadingProgress {
  readonly fraction = signal(0);
  readonly percent = computed(() => this.fraction() >= 1 ? 100 : Math.min(99, Math.round(this.fraction() * 100)));
  private readonly lifetime = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const root = document.scrollingElement ?? document.documentElement;
      let frame = 0;
      const measure = () => {
        frame = 0;
        const range = root.scrollHeight - root.clientHeight;
        const offset = Math.max(0, root.scrollTop);
        // Allow for fractional scroll offsets on zoomed and high-DPI screens.
        this.fraction.set(range <= 0 || offset >= range - 0.5 ? 1 : offset / range);
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
      const resize = new ResizeObserver(schedule);
      resize.observe(document.body);
      window.addEventListener('resize', schedule);
      window.addEventListener('scroll', schedule, { passive:true });
      window.addEventListener('pageshow', schedule);
      measure();
      this.lifetime.onDestroy(() => {
        resize.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', schedule);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('pageshow', schedule);
      });
    });
  }
}
