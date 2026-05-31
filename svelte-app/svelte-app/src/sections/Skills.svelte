<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { skills } from '../lib/data.js';

  gsap.registerPlugin(ScrollTrigger);

  onMount(() => {
    gsap.from('.skill-card', {
      opacity: 0, y: 40, stagger: 0.15, duration: 0.8,
      scrollTrigger: { trigger: '#skills', start: 'top 70%' },
    });

    // Animate skill bars
    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top 65%',
      once: true,
      onEnter: () => {
        document.querySelectorAll('.skill-bar-fill').forEach(el => {
          const target = el.getAttribute('data-level');
          gsap.to(el, { width: `${target}%`, duration: 1.2, ease: 'power2.out', delay: 0.3 });
        });
      },
    });
  });
</script>

<section id="skills">
  <div class="section-wrapper">
    <div class="skills-header">
      <span class="section-label">Technical Arsenal</span>
      <h2 class="section-title">Skills &amp; <span class="gradient-text">Expertise</span></h2>
      <p class="skills-subtitle">Command center view of the technology stack I work with daily.</p>
    </div>

    <div class="skills-grid">
      {#each skills as group}
        <div class="skill-card card" style="--accent: {group.color}">
          <div class="card-header">
            <span class="card-icon" style="color: {group.color}">{group.icon}</span>
            <h3 class="card-title">{group.category}</h3>
            <div class="card-glow" style="background: {group.color}"></div>
          </div>

          <ul class="skill-list">
            {#each group.items as item}
              <li class="skill-item">
                <div class="skill-row">
                  <span class="skill-name">{item.name}</span>
                  <span class="skill-pct" style="color: {group.color}">{item.level}%</span>
                </div>
                <div class="skill-bar">
                  <div
                    class="skill-bar-fill"
                    style="background: linear-gradient(90deg, {group.color}aa, {group.color}); width: 0%"
                    data-level="{item.level}"
                  ></div>
                </div>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  #skills {
    background: linear-gradient(180deg, var(--section-bg-b) 0%, var(--section-bg-a) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .skills-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .skills-subtitle {
    font-size: 1rem;
    color: var(--text-muted);
    margin-top: 0.75rem;
  }

  .skills-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 640px) {
    .skills-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (min-width: 1024px) {
    .skills-grid { grid-template-columns: repeat(4, 1fr); }
  }

  .skill-card {
    position: relative;
    overflow: hidden;
  }

  .skill-card:hover {
    border-color: var(--accent) !important;
    box-shadow: 0 0 30px color-mix(in srgb, var(--accent) 25%, transparent) !important;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    position: relative;
  }

  .card-icon {
    font-size: 1.4rem;
    line-height: 1;
  }

  .card-title {
    font-size: 0.92rem;
    font-weight: 700;
    color: var(--text);
    letter-spacing: 0.02em;
    flex: 1;
  }

  .card-glow {
    position: absolute;
    top: -40px;
    right: -20px;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    opacity: 0.06;
    filter: blur(20px);
    transition: opacity 0.3s;
  }

  .skill-card:hover .card-glow {
    opacity: 0.14;
  }

  .skill-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .skill-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.3rem;
  }

  .skill-name {
    font-size: 0.82rem;
    font-weight: 500;
    color: #94a3b8;
    font-family: 'Courier New', monospace;
  }

  .skill-pct {
    font-size: 0.72rem;
    font-weight: 700;
    font-family: 'Courier New', monospace;
  }

  .skill-bar {
    height: 3px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 2px;
    overflow: hidden;
  }

  .skill-bar-fill {
    height: 100%;
    border-radius: 2px;
    width: 0%;
  }
</style>
