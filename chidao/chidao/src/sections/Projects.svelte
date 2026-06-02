<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { projects } from '../lib/data.js';

  gsap.registerPlugin(ScrollTrigger);

  let expanded = null;

  onMount(() => {
    gsap.from('.project-card', {
      opacity: 0, y: 60, stagger: 0.18, duration: 0.9,
      scrollTrigger: { trigger: '#projects', start: 'top 70%' },
    });
  });

  function handleMouseMove(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * 8;
    const ry = ((x - cx) / cx) * -8;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  }

  function handleMouseLeave(card) {
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
  }
</script>

<section id="projects">
  <div class="section-wrapper">
    <div class="proj-header">
      <span class="section-label">Selected Work</span>
      <h2 class="section-title">Featured <span class="gradient-text">Projects</span></h2>
      <p class="proj-subtitle">Enterprise applications built to handle real-world scale and complexity.</p>
    </div>

    <div class="proj-grid">
      {#each projects as proj, i}
        <div
          class="project-card card"
          style="--accent: {proj.color}"
          on:mousemove={(e) => handleMouseMove(e, e.currentTarget)}
          on:mouseleave={(e) => handleMouseLeave(e.currentTarget)}
          role="button"
          tabindex="0"
          on:click={() => (expanded = expanded === i ? null : i)}
          on:keydown={(e) => e.key === 'Enter' && (expanded = expanded === i ? null : i)}
        >
          <div class="proj-color-bar" style="background: {proj.color}"></div>

          <div class="proj-top">
            <div class="proj-number" style="color: {proj.color}">0{i + 1}</div>
            <h3 class="proj-name">{proj.name}</h3>
            <div class="proj-role">{proj.role}</div>
          </div>

          <div class="proj-tech-row">
            {#each proj.tech as t}
              <span class="tech-badge" style="border-color: {proj.color}33; color: {proj.color}">{t}</span>
            {/each}
          </div>

          {#if expanded === i}
            <div class="proj-details">
              <div class="detail-row">
                <span class="detail-icon">⚡</span>
                <div>
                  <div class="detail-label">Challenge</div>
                  <p class="detail-text">{proj.challenge}</p>
                </div>
              </div>
              <div class="detail-row">
                <span class="detail-icon">⬡</span>
                <div>
                  <div class="detail-label">Solution</div>
                  <p class="detail-text">{proj.solution}</p>
                </div>
              </div>
              <div class="detail-row">
                <span class="detail-icon">◉</span>
                <div>
                  <div class="detail-label">Outcome</div>
                  <p class="detail-text">{proj.outcome}</p>
                </div>
              </div>
            </div>
          {/if}

          <button class="expand-btn" style="color: {proj.color}">
            {expanded === i ? '▲ Less' : '▼ Details'}
          </button>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  #projects {
    background: linear-gradient(180deg, var(--section-bg-a) 0%, var(--section-bg-b) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .proj-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .proj-subtitle {
    font-size: 1rem;
    color: var(--text-muted);
    margin-top: 0.75rem;
  }

  .proj-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }

  @media (min-width: 768px) {
    .proj-grid { grid-template-columns: repeat(3, 1fr); }
  }

  .project-card {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.3s, box-shadow 0.3s, transform 0.2s ease;
    transform-style: preserve-3d;
    padding-top: 0;
  }

  .project-card:hover {
    border-color: var(--accent) !important;
    box-shadow: 0 0 35px color-mix(in srgb, var(--accent) 20%, transparent) !important;
  }

  .proj-color-bar {
    height: 3px;
    margin: 0 -1.75rem;
    margin-bottom: 1.5rem;
    opacity: 0.8;
  }

  .proj-number {
    font-size: 0.72rem;
    font-weight: 700;
    font-family: 'Courier New', monospace;
    letter-spacing: 0.12em;
    margin-bottom: 0.6rem;
  }

  .proj-name {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--text);
    line-height: 1.3;
    margin-bottom: 0.35rem;
  }

  .proj-role {
    font-size: 0.78rem;
    color: #475569;
    font-family: 'Courier New', monospace;
    margin-bottom: 1.2rem;
  }

  .proj-top { margin-bottom: 1rem; }

  .proj-tech-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 1rem;
  }

  .proj-details {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.25rem 0;
    border-top: 1px solid rgba(255,255,255,0.06);
    animation: fadeSlide 0.3s ease;
  }

  @keyframes fadeSlide {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .detail-row {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
  }

  .detail-icon {
    font-size: 1rem;
    margin-top: 0.1rem;
    flex-shrink: 0;
    color: var(--accent);
  }

  .detail-label {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--accent);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.2rem;
  }

  .detail-text {
    font-size: 0.82rem;
    color: #64748b;
    line-height: 1.6;
  }

  .expand-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.75rem;
    font-weight: 600;
    font-family: 'Courier New', monospace;
    letter-spacing: 0.06em;
    padding: 0.5rem 0;
    margin-top: 0.5rem;
    width: 100%;
    text-align: left;
    transition: opacity 0.2s;
  }

  .expand-btn:hover { opacity: 0.75; }
</style>
