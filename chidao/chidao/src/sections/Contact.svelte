<script>
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  let canvas;
  let renderer, scene, camera, clock, particlesMesh;
  let animFrameId;

  const contacts = [
    {
      label: 'Email',
      value: 'xuanchi9598@gmail.com',
      href: 'mailto:xuanchi9598@gmail.com',
      icon: '✉',
      color: '#3b82f6',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/chidao',
      href: 'https://www.linkedin.com/in/dao-chi-8b2941203',
      icon: '◈',
      color: '#06b6d4',
    },
  ];

  onMount(() => {
    initParticles();
    animateParticles();

    gsap.from('.contact-headline', {
      opacity: 0, y: 50, duration: 1,
      scrollTrigger: { trigger: '#contact', start: 'top 70%' },
    });
    gsap.from('.contact-link', {
      opacity: 0, y: 30, stagger: 0.15, duration: 0.8,
      scrollTrigger: { trigger: '.contact-links', start: 'top 75%' },
    });

    window.addEventListener('resize', onResize);
  });

  onDestroy(() => {
    cancelAnimationFrame(animFrameId);
    window.removeEventListener('resize', onResize);
    renderer?.dispose();
    ScrollTrigger.getAll().forEach(t => t.kill());
  });

  function initParticles() {
    if (!canvas) return;
    const w = canvas.offsetWidth || 600;
    const h = canvas.offsetHeight || 400;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
    camera.position.z = 18;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    clock = new THREE.Clock();

    const count = 600;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random() - 0.5) * 40;
      pos[i*3+1] = (Math.random() - 0.5) * 30;
      pos[i*3+2] = (Math.random() - 0.5) * 20;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    particlesMesh = new THREE.Points(geo, new THREE.PointsMaterial({
      color: 0x3b82f6, size: 0.07, transparent: true, opacity: 0.4, sizeAttenuation: true,
    }));
    scene.add(particlesMesh);
  }

  function animateParticles() {
    const t = clock ? clock.getElapsedTime() : 0;
    if (particlesMesh) {
      particlesMesh.rotation.y = t * 0.025;
      particlesMesh.rotation.x = t * 0.012;
    }
    renderer?.render(scene, camera);
    animFrameId = requestAnimationFrame(animateParticles);
  }

  function onResize() {
    if (!canvas || !renderer || !camera) return;
    camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
  }
</script>

<section id="contact">
  <canvas class="contact-canvas" bind:this={canvas}></canvas>

  <div class="section-wrapper contact-content">
    <span class="section-label">Get In Touch</span>
    <h2 class="contact-headline section-title">
      Let's Build Something<br><span class="gradient-text">Great Together</span>
    </h2>
    <p class="contact-sub">
      Open to Senior / Lead Frontend roles, interesting contract projects,
      and conversations about modern frontend architecture.
    </p>

    <div class="contact-links">
      {#each contacts as c}
        <a href={c.href} class="contact-link card" style="--accent: {c.color}" target="_blank" rel="noopener">
          <span class="contact-icon" style="color: {c.color}">{c.icon}</span>
          <div class="contact-info">
            <div class="contact-label">{c.label}</div>
            <div class="contact-value">{c.value}</div>
          </div>
          <span class="contact-arrow" style="color: {c.color}">→</span>
        </a>
      {/each}
    </div>

    <p class="contact-footer">
      Based in Ho Chi Minh City, Vietnam &nbsp;·&nbsp; Open to Remote / Hybrid
    </p>
  </div>
</section>

<style>
  #contact {
    position: relative;
    background: linear-gradient(180deg, var(--section-bg-b) 0%, var(--footer-bg) 100%);
    border-top: 1px solid rgba(59, 130, 246, 0.08);
    overflow: hidden;
    text-align: center;
  }

  .contact-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
  }

  .contact-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .contact-headline {
    margin-top: 0.75rem;
    margin-bottom: 1.25rem;
  }

  .contact-sub {
    font-size: 1rem;
    color: var(--text-muted);
    max-width: 460px;
    line-height: 1.75;
    margin-bottom: 3rem;
  }

  .contact-links {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    max-width: 520px;
  }

  .contact-link {
    display: flex;
    align-items: center;
    gap: 1rem;
    text-decoration: none;
    flex: 1;
    padding: 1.25rem 1.5rem;
    transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
  }

  .contact-link:hover {
    border-color: var(--accent) !important;
    box-shadow: 0 0 25px color-mix(in srgb, var(--accent) 20%, transparent) !important;
    transform: translateY(-4px);
  }

  .contact-icon {
    font-size: 1.4rem;
    flex-shrink: 0;
  }

  .contact-info {
    flex: 1;
    text-align: left;
  }

  .contact-label {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--text-muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 0.2rem;
  }

  .contact-value {
    font-size: 0.82rem;
    font-family: 'Courier New', monospace;
    color: var(--text-dim);
  }

  .contact-arrow {
    font-size: 1.1rem;
    transition: transform 0.2s;
  }

  .contact-link:hover .contact-arrow {
    transform: translateX(4px);
  }

  .contact-footer {
    margin-top: 3rem;
    font-size: 0.82rem;
    color: #334155;
    font-family: 'Courier New', monospace;
  }
</style>
