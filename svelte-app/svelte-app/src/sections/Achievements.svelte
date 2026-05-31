<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { achievements } from '../lib/data.js';

  gsap.registerPlugin(ScrollTrigger);

  const metrics = [
    { label: 'Angular Upgrade Projects', value: 5, suffix: '+', icon: '↑', color: '#3b82f6', detail: 'Major version upgrades including v12→v14, v14→v17' },
    { label: 'Enterprise Apps Delivered', value: 12, suffix: '+', icon: '⬡', color: '#8b5cf6', detail: 'Production apps used by thousands of internal users' },
    { label: 'Auth Implementations', value: 3, suffix: '', icon: '◉', color: '#10b981', detail: 'Azure AD, MSAL, and custom OAuth 2.0 flows' },
    { label: 'Years of Experience', value: 5, suffix: '+', icon: '◈', color: '#06b6d4', detail: 'At Bosch Global Software Technologies, Hanoi' },
  ];

  const expertiseAreas = [
    { label: 'Angular Upgrade Projects', pct: 95, color: '#3b82f6' },
    { label: 'Performance Optimization', pct: 88, color: '#8b5cf6' },
    { label: 'Enterprise Auth', pct: 82, color: '#10b981' },
    { label: 'Frontend Architecture', pct: 90, color: '#06b6d4' },
    { label: 'Reusable Components', pct: 92, color: '#f59e0b' },
  ];

  let counters = metrics.map(() => 0);

  onMount(() => {
    gsap.from('.ach-stat', {
      opacity: 0, y: 40, stagger: 0.15, duration: 0.8,
      scrollTrigger: { trigger: '#achievements', start: 'top 70%' },
    });

    gsap.from('.expertise-fill', {
      scaleX: 0, stagger: 0.1, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: '.expertise-list', start: 'top 75%' },
    });

    ScrollTrigger.create({
      trigger: '#achievements',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        metrics.forEach((m, i) => {
          gsap.to({ val: 0 }, {
            val: m.value, duration: 1.8 + i * 0.2, ease: 'power2.out',
            onUpdate() { counters[i] = Math.round(this.targets()[0].val); counters = [...counters]; },
            onComplete() { counters[i] = m.value; counters = [...counters]; },
          });
        });
      },
    });
  });
</script>

<section id="achievements">
  <div class="section-wrapper">
    <div class="ach-header">
      <span class="section-label">Impact</span>
      <h2 class="section-title">Technical <span class="gradient-text">Achievements</span></h2>
    </div>

    <div class="ach-grid">
      {#each metrics as m, i}
        <div class="ach-stat card" style="--accent: {m.color}">
          <div class="ach-icon" style="color: {m.color}">{m.icon}</div>
          <div class="ach-value" style="color: {m.color}">
            {counters[i]}{m.suffix}
          </div>
          <div class="ach-label">{m.label}</div>
          <p class="ach-detail">{m.detail}</p>
        </div>
      {/each}
    </div>

    <div class="expertise-section">
      <h3 class="expertise-title">Expertise Depth</h3>
      <ul class="expertise-list">
        {#each expertiseAreas as e}
          <li class="expertise-item">
            <div class="expertise-header">
              <span class="expertise-label">{e.label}</span>
              <span class="expertise-pct" style="color: {e.color}">{e.pct}%</span>
            </div>
            <div class="expertise-bar">
              <div
                class="expertise-fill"
                style="width: {e.pct}%; background: linear-gradient(90deg, {e.color}88, {e.color}); transform-origin: left"
              ></div>
            </div>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  #achievements {
    background: linear-gradient(180deg, var(--section-bg-b) 0%, var(--section-bg-a) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .ach-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .ach-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    margin-bottom: 4rem;
  }

  @media (min-width: 768px) {
    .ach-grid { grid-template-columns: repeat(4, 1fr); }
  }

  .ach-stat {
    text-align: center;
    padding: 2rem 1.25rem;
  }

  .ach-stat:hover {
    border-color: var(--accent) !important;
    box-shadow: 0 0 30px color-mix(in srgb, var(--accent) 20%, transparent) !important;
  }

  .ach-icon {
    font-size: 1.6rem;
    margin-bottom: 0.75rem;
    display: block;
  }

  .ach-value {
    font-size: 2.8rem;
    font-weight: 900;
    line-height: 1;
    margin-bottom: 0.5rem;
    font-variant-numeric: tabular-nums;
  }

  .ach-label {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 0.5rem;
  }

  .ach-detail {
    font-size: 0.72rem;
    color: #475569;
    line-height: 1.5;
  }

  .expertise-section {
    max-width: 680px;
    margin: 0 auto;
  }

  .expertise-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-dim);
    margin-bottom: 1.75rem;
    text-align: center;
    letter-spacing: 0.04em;
  }

  .expertise-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .expertise-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.4rem;
  }

  .expertise-label {
    font-size: 0.85rem;
    color: #94a3b8;
  }

  .expertise-pct {
    font-size: 0.8rem;
    font-weight: 700;
    font-family: 'Courier New', monospace;
  }

  .expertise-bar {
    height: 4px;
    background: rgba(255,255,255,0.06);
    border-radius: 2px;
    overflow: hidden;
  }

  .expertise-fill {
    height: 100%;
    border-radius: 2px;
  }
</style>
