<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { timeline } from '../lib/data.js';

  gsap.registerPlugin(ScrollTrigger);

  onMount(() => {
    gsap.from('.tl-item', {
      opacity: 0,
      x: (i) => (i % 2 === 0 ? -60 : 60),
      duration: 0.9,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '#timeline',
        start: 'top 70%',
      },
    });

    gsap.from('.tl-node', {
      scale: 0, duration: 0.5, stagger: 0.2,
      scrollTrigger: { trigger: '#timeline', start: 'top 70%' },
    });

    gsap.from('.tl-line-fill', {
      scaleY: 0, duration: 1.5, ease: 'power2.out',
      scrollTrigger: { trigger: '#timeline', start: 'top 70%', end: 'bottom 80%', scrub: true },
    });
  });
</script>

<section id="timeline">
  <div class="section-wrapper">
    <div class="tl-header">
      <span class="section-label">Career Journey</span>
      <h2 class="section-title">Professional <span class="gradient-text">Timeline</span></h2>
      <p class="tl-subtitle">Five years of growth, from fresher to senior engineer, building enterprise software that matters.</p>
    </div>

    <div class="tl-container">
      <div class="tl-spine">
        <div class="tl-line-bg"></div>
        <div class="tl-line-fill"></div>
      </div>

      {#each timeline as item, i}
        <div class="tl-item" class:right={i % 2 !== 0}>
          <div class="tl-card card">
            <div class="tl-year" style="color: {i % 2 === 0 ? '#3b82f6' : '#06b6d4'}">{item.year}</div>
            <h3 class="tl-title">{item.title}</h3>
            <div class="tl-company">{item.company}</div>
            <p class="tl-desc">{item.description}</p>
            <div class="tl-tags">
              {#each item.tags as tag}
                <span class="tl-tag">{tag}</span>
              {/each}
            </div>
          </div>
          <div class="tl-node" style="background: {i % 2 === 0 ? '#3b82f6' : '#06b6d4'}"></div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  #timeline {
    background: linear-gradient(180deg, var(--section-bg-a) 0%, var(--section-bg-b) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .tl-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .tl-subtitle {
    font-size: 1rem;
    color: var(--text-muted);
    margin-top: 0.75rem;
    max-width: 540px;
    margin-left: auto;
    margin-right: auto;
  }

  .tl-container {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .tl-spine {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    overflow: hidden;
  }

  @media (min-width: 768px) {
    .tl-spine { left: 50%; transform: translateX(-50%); }
  }

  .tl-line-bg {
    position: absolute;
    inset: 0;
    background: rgba(59, 130, 246, 0.1);
  }

  .tl-line-fill {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, #3b82f6, #06b6d4, #8b5cf6);
    transform-origin: top;
  }

  .tl-item {
    display: flex;
    align-items: center;
    padding-left: 2rem;
    gap: 1.5rem;
    position: relative;
  }

  @media (min-width: 768px) {
    .tl-item {
      padding-left: 0;
      width: 47%;
      align-self: flex-start;
    }

    .tl-item.right {
      align-self: flex-end;
      flex-direction: row-reverse;
      text-align: right;
    }

    .tl-item.right .tl-tags {
      justify-content: flex-end;
    }
  }

  .tl-card {
    flex: 1;
  }

  .tl-node {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    flex-shrink: 0;
    box-shadow: 0 0 12px currentColor;
    position: absolute;
    left: -6px;
    z-index: 2;
  }

  @media (min-width: 768px) {
    .tl-node {
      position: absolute;
      left: auto;
      right: -8%;
    }

    .tl-item.right .tl-node {
      right: auto;
      left: -8%;
    }
  }

  .tl-year {
    font-size: 0.78rem;
    font-weight: 700;
    font-family: 'Courier New', monospace;
    letter-spacing: 0.1em;
    margin-bottom: 0.5rem;
  }

  .tl-title {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 0.25rem;
  }

  .tl-company {
    font-size: 0.82rem;
    color: #475569;
    margin-bottom: 0.75rem;
    font-family: 'Courier New', monospace;
  }

  .tl-desc {
    font-size: 0.88rem;
    color: #64748b;
    line-height: 1.65;
    margin-bottom: 1rem;
  }

  .tl-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tl-tag {
    padding: 0.2rem 0.6rem;
    background: rgba(59, 130, 246, 0.08);
    border: 1px solid rgba(59, 130, 246, 0.15);
    border-radius: 0.3rem;
    font-size: 0.72rem;
    color: #93c5fd;
    font-family: 'Courier New', monospace;
  }
</style>
