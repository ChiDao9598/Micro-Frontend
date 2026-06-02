<script>
  import { onMount, onDestroy } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { architectureNodes } from '../lib/data.js';

  gsap.registerPlugin(ScrollTrigger);

  let hoveredNode = null;
  let packetTimelines = [];

  const connections = [
    { from: 'frontend', to: 'gateway' },
    { from: 'gateway', to: 'backend' },
    { from: 'gateway', to: 'auth' },
    { from: 'backend', to: 'database' },
    { from: 'auth', to: 'database' },
    { from: 'database', to: 'cloud' },
  ];

  function getNode(id) { return architectureNodes.find(n => n.id === id); }

  function midpoint(from, to, f = 0.5) {
    const a = getNode(from), b = getNode(to);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
  }

  onMount(() => {
    gsap.from('.arch-node-group', {
      opacity: 0, scale: 0.6, stagger: 0.1, duration: 0.7,
      scrollTrigger: { trigger: '#architecture', start: 'top 70%' },
    });

    gsap.from('.arch-conn', {
      strokeDashoffset: 200, opacity: 0, stagger: 0.1, duration: 1,
      scrollTrigger: { trigger: '#architecture', start: 'top 65%' },
    });

    // Animate data packets along each connection
    connections.forEach((conn, i) => {
      const a = getNode(conn.from), b = getNode(conn.to);
      const packet = document.querySelector(`#packet-${i}`);
      if (!packet) return;

      const tl = gsap.timeline({ repeat: -1, delay: i * 0.6 });
      tl.set(packet, { attr: { cx: a.x, cy: a.y + 30 }, opacity: 0 })
        .to(packet,  { duration: 0, opacity: 1 })
        .to(packet,  { attr: { cx: b.x, cy: b.y - 30 }, duration: 1.8 + i * 0.2, ease: 'power1.inOut' })
        .to(packet,  { duration: 0, opacity: 0 })
        .to(packet,  { duration: 0.8 + i * 0.15 });

      packetTimelines.push(tl);
    });
  });

  onDestroy(() => {
    packetTimelines.forEach(t => t.kill());
    ScrollTrigger.getAll().forEach(t => t.kill());
  });

  function pathD(from, to) {
    const a = getNode(from), b = getNode(to);
    const mx = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y + 30} C ${mx} ${a.y + 30}, ${mx} ${b.y - 30}, ${b.x} ${b.y - 30}`;
  }
</script>

<section id="architecture">
  <div class="section-wrapper">
    <div class="arch-header">
      <span class="section-label">System Design</span>
      <h2 class="section-title">Interactive <span class="gradient-text">Architecture</span></h2>
      <p class="arch-subtitle">How enterprise frontend systems are structured — hover nodes to explore.</p>
    </div>

    <div class="arch-diagram-wrap">
      <svg class="arch-svg" viewBox="0 0 800 640" preserveAspectRatio="xMidYMid meet">
        <!-- Connection paths -->
        {#each connections as conn, i}
          <path
            class="arch-conn"
            d={pathD(conn.from, conn.to)}
            fill="none"
            stroke="rgba(59,130,246,0.25)"
            stroke-width="1.5"
            stroke-dasharray="8 4"
          />
        {/each}

        <!-- Data packets -->
        {#each connections as conn, i}
          <circle id="packet-{i}" r="4" fill="#06b6d4" opacity="0">
            <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite" />
          </circle>
        {/each}

        <!-- Nodes -->
        {#each architectureNodes as node}
          <g
            class="arch-node-group"
            transform="translate({node.x}, {node.y})"
            on:mouseenter={() => (hoveredNode = node)}
            on:mouseleave={() => (hoveredNode = null)}
            role="img"
            aria-label={node.label}
          >
            <!-- Glow ring -->
            <ellipse rx="68" ry="26" fill="none"
              stroke={node.color} stroke-width="1"
              opacity={hoveredNode?.id === node.id ? 0.5 : 0.15}
              style="transition: opacity 0.3s"
            />
            <!-- Node bg -->
            <rect x="-60" y="-20" width="120" height="40" rx="8"
              fill={hoveredNode?.id === node.id ? node.color + '28' : 'rgba(13,31,60,0.95)'}
              stroke={node.color}
              stroke-width={hoveredNode?.id === node.id ? 1.5 : 0.8}
              style="transition: all 0.3s"
            />
            <!-- Label -->
            <text text-anchor="middle" y="5" fill="white"
              font-size="11" font-weight="600" font-family="system-ui, sans-serif"
            >{node.label}</text>
          </g>
        {/each}
      </svg>

      <!-- Hover tooltip -->
      {#if hoveredNode}
        <div class="arch-tooltip">
          <div class="tooltip-label" style="color: {hoveredNode.color}">{hoveredNode.label}</div>
          <p class="tooltip-desc">{hoveredNode.desc}</p>
        </div>
      {/if}
    </div>

    <!-- Legend -->
    <div class="arch-legend">
      {#each architectureNodes as node}
        <div class="legend-item">
          <span class="legend-dot" style="background: {node.color}"></span>
          <span>{node.label}</span>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  #architecture {
    background: linear-gradient(180deg, var(--section-bg-b) 0%, var(--section-bg-a) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
  }

  .arch-header {
    text-align: center;
    margin-bottom: 3.5rem;
  }

  .arch-subtitle {
    font-size: 1rem;
    color: var(--text-muted);
    margin-top: 0.75rem;
  }

  .arch-diagram-wrap {
    position: relative;
    max-width: 700px;
    margin: 0 auto;
  }

  .arch-svg {
    width: 100%;
    height: auto;
    cursor: crosshair;
  }

  .arch-node-group {
    cursor: pointer;
  }

  .arch-tooltip {
    position: absolute;
    bottom: -5rem;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(13, 31, 60, 0.97);
    border: 1px solid rgba(59, 130, 246, 0.25);
    border-radius: 0.75rem;
    padding: 0.75rem 1.25rem;
    min-width: 260px;
    max-width: 340px;
    pointer-events: none;
    text-align: center;
    backdrop-filter: blur(12px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  }

  @media (min-width: 768px) {
    .arch-tooltip { bottom: auto; top: 50%; right: -22rem; left: auto; transform: translateY(-50%); }
  }

  .tooltip-label {
    font-size: 0.88rem;
    font-weight: 700;
    margin-bottom: 0.4rem;
  }

  .tooltip-desc {
    font-size: 0.8rem;
    color: #64748b;
    line-height: 1.55;
  }

  .arch-legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.25rem;
    margin-top: 3rem;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8rem;
    color: #64748b;
  }

  .legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
</style>
