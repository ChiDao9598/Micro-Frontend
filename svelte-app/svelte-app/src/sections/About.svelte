<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '12+', label: 'Enterprise Apps' },
    { value: '3',   label: 'Auth Systems' },
    { value: '4',   label: 'Frameworks' },
  ];

  const specializations = [
    'Angular', 'React', 'TypeScript', 'Enterprise Applications',
    'Authentication & Security', 'Frontend Architecture',
    'Performance Optimization', 'Cloud & DevOps Dashboards',
  ];

  onMount(() => {
    gsap.from('.about-text-col', {
      opacity: 0, x: -50, duration: 1,
      scrollTrigger: { trigger: '#about', start: 'top 70%' },
    });
    gsap.from('.about-visual-col', {
      opacity: 0, x: 50, duration: 1,
      scrollTrigger: { trigger: '#about', start: 'top 70%' },
    });
    gsap.from('.about-stat', {
      opacity: 0, y: 30, stagger: 0.12, duration: 0.7,
      scrollTrigger: { trigger: '.about-stats', start: 'top 80%' },
    });
    gsap.from('.spec-pill', {
      opacity: 0, scale: 0.7, stagger: 0.06, duration: 0.5,
      scrollTrigger: { trigger: '.about-visual-col', start: 'top 75%' },
    });
  });
</script>

<section id="about">
  <div class="section-wrapper about-grid">
    <div class="about-text-col">
      <span class="section-label">About Me</span>
      <h2 class="section-title">Crafting Enterprise<br><span class="gradient-text">Frontends at Scale</span></h2>

      <p class="about-para">
        I'm a Senior Frontend Engineer with 5+ years of experience at Bosch Global Software Technologies,
        building enterprise-grade applications trusted by thousands of internal users daily.
      </p>
      <p class="about-para">
        My work spans large-scale Angular applications, cloud authentication systems,
        real-time dashboards, and — most recently — Micro Frontend architectures
        that allow multiple frameworks to coexist seamlessly in a single product.
      </p>
      <p class="about-para">
        I care deeply about performance, developer experience, and shipping software
        that engineers and users are both proud of.
      </p>

      <div class="about-stats">
        {#each stats as s}
          <div class="about-stat">
            <span class="stat-value">{s.value}</span>
            <span class="stat-label">{s.label}</span>
          </div>
        {/each}
      </div>
    </div>

    <div class="about-visual-col">
      <div class="terminal-card">
        <div class="terminal-header">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
          <span class="terminal-title">profile.ts</span>
        </div>
        <pre class="terminal-body"><code><span class="kw">const</span> <span class="var">chiDao</span> = <span class="punct">&#123;</span>
  <span class="prop">role</span><span class="punct">:</span> <span class="str">"Senior Frontend Engineer"</span><span class="punct">,</span>
  <span class="prop">company</span><span class="punct">:</span> <span class="str">"Bosch Global SW Tech"</span><span class="punct">,</span>
  <span class="prop">experience</span><span class="punct">:</span> <span class="str">"5+ years"</span><span class="punct">,</span>
  <span class="prop">stack</span><span class="punct">: [</span>
    <span class="str">"Angular"</span><span class="punct">,</span> <span class="str">"React"</span><span class="punct">,</span>
    <span class="str">"TypeScript"</span><span class="punct">,</span> <span class="str">"RxJS"</span><span class="punct">,</span>
  <span class="punct">],</span>
  <span class="prop">currentlyBuilding</span><span class="punct">:</span>
    <span class="str">"Micro Frontend platform"</span><span class="punct">,</span>
  <span class="prop">openTo</span><span class="punct">:</span> <span class="str">"Senior / Lead roles"</span><span class="punct">,</span>
<span class="punct">&#125;</span></code></pre>
      </div>

      <div class="spec-grid">
        {#each specializations as s}
          <span class="spec-pill">{s}</span>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  #about {
    background: linear-gradient(180deg, var(--section-bg-a) 0%, var(--section-bg-b) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 4rem;
    align-items: start;
  }

  @media (min-width: 900px) {
    .about-grid {
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }
  }

  .about-para {
    font-size: 1.02rem;
    color: #94a3b8;
    line-height: 1.8;
    margin-bottom: 1.2rem;
    margin-top: 1.2rem;
  }

  .about-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    margin-top: 2.5rem;
  }

  @media (min-width: 480px) {
    .about-stats { grid-template-columns: repeat(4, 1fr); }
  }

  .about-stat {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 1rem;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    text-align: center;
  }

  .stat-value {
    font-size: 1.8rem;
    font-weight: 800;
    background: linear-gradient(135deg, #3b82f6, #06b6d4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .stat-label {
    font-size: 0.75rem;
    color: var(--text-muted);
    font-weight: 500;
  }

  /* Terminal card */
  .terminal-card {
    background: #0f172a;
    border: 1px solid rgba(59, 130, 246, 0.2);
    border-radius: 0.875rem;
    overflow: hidden;
    box-shadow: 0 0 40px rgba(59, 130, 246, 0.08), 0 20px 60px rgba(0, 0, 0, 0.5);
    margin-bottom: 1.5rem;
  }

  .terminal-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: #162236;
    border-bottom: 1px solid rgba(59, 130, 246, 0.12);
  }

  .dot {
    width: 11px;
    height: 11px;
    border-radius: 50%;
  }
  .dot.red    { background: #ff5f57; }
  .dot.yellow { background: #febc2e; }
  .dot.green  { background: #28c840; }

  .terminal-title {
    font-size: 0.78rem;
    color: #475569;
    font-family: 'Courier New', monospace;
    margin-left: auto;
    margin-right: auto;
  }

  .terminal-body {
    padding: 1.25rem 1.5rem;
    font-family: 'Courier New', monospace;
    font-size: 0.82rem;
    line-height: 1.7;
    overflow-x: auto;
  }

  .kw   { color: #818cf8; }
  .var  { color: #67e8f9; }
  .prop { color: #93c5fd; }
  .str  { color: #86efac; }
  .punct{ color: #64748b; }

  /* Specialization pills */
  .spec-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .spec-pill {
    padding: 0.4rem 0.9rem;
    background: rgba(59, 130, 246, 0.07);
    border: 1px solid rgba(59, 130, 246, 0.18);
    border-radius: 999px;
    font-size: 0.8rem;
    color: #93c5fd;
    font-weight: 500;
    transition: background 0.2s, border-color 0.2s;
  }

  .spec-pill:hover {
    background: rgba(59, 130, 246, 0.15);
    border-color: rgba(59, 130, 246, 0.35);
  }
</style>
