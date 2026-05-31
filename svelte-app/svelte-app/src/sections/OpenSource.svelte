<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { openSource } from '../lib/data.js';

  gsap.registerPlugin(ScrollTrigger);

  onMount(() => {
    gsap.from('.os-card', {
      opacity: 0, y: 50, stagger: 0.15, duration: 0.8,
      scrollTrigger: { trigger: '#open-source', start: 'top 70%' },
    });
  });
</script>

<section id="open-source">
  <div class="section-wrapper">
    <div class="os-header">
      <span class="section-label">Open Source &amp; Learning</span>
      <h2 class="section-title">Personal <span class="gradient-text">Projects</span></h2>
      <p class="os-subtitle">Experiments, playgrounds, and learning exercises — where I explore new technologies.</p>
    </div>

    <div class="os-grid">
      {#each openSource as proj}
        <div class="os-card card" style="--accent: {proj.color}">
          <div class="os-dot-accent" style="background: {proj.color}"></div>

          <div class="os-card-top">
            <svg class="os-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="color: {proj.color}">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482
                   0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462
                   -.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832
                   .092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683
                   -.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836
                   c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647
                   .64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852
                   0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12
                   22 6.477 17.523 2 12 2z"/>
            </svg>
            <h3 class="os-name">{proj.name}</h3>
          </div>

          <p class="os-desc">{proj.desc}</p>

          <div class="os-tags">
            {#each proj.tags as t}
              <span class="os-tag" style="border-color: {proj.color}33; color: {proj.color}">{t}</span>
            {/each}
          </div>

          <a href={proj.link} class="os-link" style="color: {proj.color}">
            View Project →
          </a>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  #open-source {
    background: linear-gradient(180deg, var(--section-bg-a) 0%, var(--section-bg-b) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .os-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .os-subtitle {
    font-size: 1rem;
    color: var(--text-muted);
    margin-top: 0.75rem;
  }

  .os-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 640px) {
    .os-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (min-width: 1024px) {
    .os-grid { grid-template-columns: repeat(4, 1fr); }
  }

  .os-card {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .os-card:hover {
    border-color: var(--accent) !important;
    box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 18%, transparent) !important;
    transform: translateY(-4px);
  }

  .os-dot-accent {
    position: absolute;
    top: -30px;
    right: -20px;
    width: 70px;
    height: 70px;
    border-radius: 50%;
    opacity: 0.07;
    filter: blur(18px);
  }

  .os-card-top {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .os-icon {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  }

  .os-name {
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--text);
    line-height: 1.3;
  }

  .os-desc {
    font-size: 0.82rem;
    color: #64748b;
    line-height: 1.6;
    flex: 1;
  }

  .os-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  .os-tag {
    padding: 0.2rem 0.55rem;
    border: 1px solid;
    border-radius: 0.25rem;
    font-size: 0.7rem;
    font-family: 'Courier New', monospace;
    font-weight: 500;
  }

  .os-link {
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
    transition: opacity 0.2s;
    font-family: 'Courier New', monospace;
  }

  .os-link:hover { opacity: 0.7; }
</style>
