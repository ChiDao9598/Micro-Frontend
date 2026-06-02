<script>
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  let heroEl;
  let canvas;
  let renderer, scene, camera, clock;
  let particles, serverRacks = [], connections = [];
  let animFrameId;
  let mouseX = 0, mouseY = 0;

  onMount(() => {
    initScene();
    animateScene();
    revealContent();
    initScrollCamera();
    window.addEventListener('resize', onResize);
    heroEl.addEventListener('mousemove', onMouseMove);
  });

  onDestroy(() => {
    cancelAnimationFrame(animFrameId);
    window.removeEventListener('resize', onResize);
    renderer?.dispose();
    ScrollTrigger.getAll().forEach(t => t.kill());
  });

  function initScene() {
    const w = canvas.offsetWidth || window.innerWidth;
    const h = canvas.offsetHeight || window.innerHeight;
    const isMobile = window.innerWidth < 768;

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f172a, 0.013);
    scene.background = new THREE.Color(0x0f172a);

    camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 120);
    camera.position.set(0, 2, 22);
    camera.lookAt(0, 0, -5);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    clock = new THREE.Clock();

    // Lighting
    scene.add(new THREE.AmbientLight(0x0a1428, 2));

    const blueLight = new THREE.PointLight(0x1a6aff, 4, 60);
    blueLight.position.set(-15, 15, 10);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x00c8ff, 3, 50);
    cyanLight.position.set(14, -4, 16);
    scene.add(cyanLight);

    const rimLight = new THREE.PointLight(0x6600ff, 1.5, 40);
    rimLight.position.set(0, -10, -10);
    scene.add(rimLight);

    buildParticles(isMobile ? 1200 : 2800);
    buildRacks();
    buildGrid();
  }

  function buildParticles(count) {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 65;
      pos[i * 3 + 2] = Math.random() * -55 - 5;

      const cyan = Math.random() > 0.65;
      col[i * 3]     = cyan ? 0.02 : 0.22;
      col[i * 3 + 1] = cyan ? 0.75 : 0.50;
      col[i * 3 + 2] = 1.0;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    particles = new THREE.Points(geo, new THREE.PointsMaterial({
      size: 0.09, vertexColors: true,
      transparent: true, opacity: 0.75, sizeAttenuation: true,
    }));
    scene.add(particles);
  }

  function buildRacks() {
    const rackPositions = [
      [-14, 1, -6], [-9, -2, -10], [-4, 3, -14], [0, -1, -17],
      [4, 4, -13], [9, -2, -10], [14, 2, -6], [-7, -4, -4], [7, 3, -4],
    ];

    const rackGeo = new THREE.BoxGeometry(1.6, 3.2, 0.9);
    const edgesGeo = new THREE.EdgesGeometry(rackGeo);

    rackPositions.forEach((pos, i) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x071530, emissive: new THREE.Color(0x081e44).multiplyScalar(0.4),
        roughness: 0.2, metalness: 0.95,
      });
      const rack = new THREE.Mesh(rackGeo, mat);
      rack.position.set(...pos);
      rack.rotation.y = (Math.random() - 0.5) * 0.6;
      rack.userData.baseY = pos[1];
      rack.userData.phase = i * 1.3;
      scene.add(rack);

      const edgeColor = i % 2 === 0 ? 0x0055ff : 0x00ccff;
      const edges = new THREE.LineSegments(edgesGeo, new THREE.LineBasicMaterial({
        color: edgeColor, transparent: true, opacity: 0.7,
      }));
      rack.add(edges);

      serverRacks.push(rack);
    });

    // Connection lines between nearby racks
    const pairs = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[0,7],[6,8]];
    pairs.forEach(([a, b]) => {
      const pts = [serverRacks[a].position.clone(), serverRacks[b].position.clone()];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({
        color: 0x003388, transparent: true, opacity: 0.25,
      }));
      scene.add(line);
      connections.push(line);
    });
  }

  function buildGrid() {
    const grid = new THREE.GridHelper(100, 40, 0x0a1e40, 0x0a1e40);
    grid.position.y = -7;
    grid.material.opacity = 0.35;
    grid.material.transparent = true;
    scene.add(grid);
  }

  function animateScene() {
    const elapsed = clock.getElapsedTime();

    if (particles) particles.rotation.y = elapsed * 0.018;

    serverRacks.forEach(r => {
      r.position.y = r.userData.baseY + Math.sin(elapsed * 0.7 + r.userData.phase) * 0.28;
    });

    // Subtle camera mouse parallax
    camera.position.x += (mouseX * 3 - camera.position.x) * 0.025;
    camera.position.y += (mouseY * 2 + 2 - camera.position.y) * 0.025;
    camera.lookAt(0, 0, -5);

    renderer.render(scene, camera);
    animFrameId = requestAnimationFrame(animateScene);
  }

  function revealContent() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-photo-side',   { opacity: 0, x: 60, duration: 1.2, delay: 0.2 })
      .from('.hero-badge',        { opacity: 0, y: 24, duration: 0.9 }, '-=0.8')
      .from('.hero-h1',           { opacity: 0, y: 50, duration: 1.1 }, '-=0.6')
      .from('.hero-h2',           { opacity: 0, y: 36, duration: 0.9 }, '-=0.6')
      .from('.hero-techs span',   { opacity: 0, scale: 0.6, stagger: 0.12, duration: 0.6 }, '-=0.4')
      .from('.hero-desc',         { opacity: 0, y: 24, duration: 0.8 }, '-=0.3')
      .from('.hero-cta-group .btn-primary, .hero-cta-group .btn-outline', {
        opacity: 0, y: 20, stagger: 0.15, duration: 0.7,
      }, '-=0.3');
  }

  function initScrollCamera() {
    ScrollTrigger.create({
      trigger: heroEl,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
      onUpdate: self => {
        if (!camera) return;
        camera.position.z = 22 + self.progress * 12;
        camera.position.y = 2 - self.progress * 4;
      },
    });
  }

  function onMouseMove(e) {
    const rect = heroEl.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width - 0.5);
    mouseY = -((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onResize() {
    if (!canvas || !renderer || !camera) return;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
</script>

<section class="hero" id="top" bind:this={heroEl}>
  <canvas class="hero-canvas" bind:this={canvas}></canvas>

  <div class="hero-overlay"></div>

  <div class="hero-content">
    <div class="hero-text">
      <div class="hero-badge">
        <span class="pulse-dot"></span>
        Available for Opportunities
      </div>

      <h1 class="hero-h1">Hi, I'm <span class="gradient-text">Chi Dao</span></h1>
      <h2 class="hero-h2">Senior Frontend Developer</h2>

      <div class="hero-techs">
        <span>Angular</span>
        <span class="sep">|</span>
        <span>React</span>
        <span class="sep">|</span>
        <span>TypeScript</span>
      </div>

      <p class="hero-desc">
        Building scalable enterprise applications and modern user experiences.<br>
        5+ years crafting production-grade frontends at Bosch.
      </p>

      <div class="hero-cta-group">
        <a href="#projects" class="btn-primary">View Projects</a>
        <a href="#contact" class="btn-outline">Contact Me</a>
      </div>
    </div>

    <div class="hero-photo-side">
      <div class="photo-frame">
        <div class="photo-ring"></div>
        <div class="photo-ring photo-ring-2"></div>
        <div class="photo-glow"></div>
        <img
          src="https://raw.githubusercontent.com/ChiDao9598/Chi-Portfolio/refs/heads/master/src/assets/img/photo.png"
          alt="Chi Dao"
          class="hero-photo"
        />
      </div>
    </div>
  </div>

  <div class="scroll-cue">
    <div class="scroll-line"></div>
    <span>Scroll to explore</span>
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: #0f172a;
  }

  .hero-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
  }

  .hero-overlay {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 40%, rgba(5, 12, 26, 0.6) 100%);
    z-index: 1;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr;
    align-items: center;
    gap: 3rem;
    padding: 2rem 1.5rem;
    max-width: 1100px;
    width: 100%;
    text-align: center;
  }

  @media (min-width: 860px) {
    .hero-content {
      grid-template-columns: 1fr auto;
      text-align: left;
      gap: 5rem;
    }
  }

  /* Photo side — above text on mobile, to the right on desktop */
  .hero-photo-side {
    order: -1;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  @media (min-width: 860px) {
    .hero-photo-side {
      order: 1;
    }
    .hero-techs { justify-content: flex-start; }
    .hero-cta-group { justify-content: flex-start; }
    .hero-desc { margin: 0 0 2.5rem; }
  }

  .photo-frame {
    position: relative;
    width: 240px;
    height: 240px;
  }

  @media (min-width: 480px) {
    .photo-frame { width: 280px; height: 280px; }
  }

  @media (min-width: 860px) {
    .photo-frame { width: 320px; height: 320px; }
  }

  .hero-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    border-radius: 50%;
    border: 2px solid rgba(6, 182, 212, 0.5);
    box-shadow:
      0 0 0 4px rgba(59, 130, 246, 0.12),
      0 0 40px rgba(59, 130, 246, 0.35),
      0 0 80px rgba(6, 182, 212, 0.15);
    position: relative;
    z-index: 2;
    display: block;
  }

  .photo-glow {
    position: absolute;
    inset: -20px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%);
    z-index: 0;
  }

  .photo-ring {
    position: absolute;
    inset: -14px;
    border-radius: 50%;
    border: 1px solid rgba(59, 130, 246, 0.22);
    z-index: 1;
    animation: spinRing 14s linear infinite;
  }

  .photo-ring::after {
    content: '';
    position: absolute;
    top: -5px;
    left: 50%;
    transform: translateX(-50%);
    width: 9px;
    height: 9px;
    background: #3b82f6;
    border-radius: 50%;
    box-shadow: 0 0 10px #3b82f6, 0 0 20px rgba(59, 130, 246, 0.5);
  }

  .photo-ring-2 {
    inset: -26px;
    border-color: rgba(6, 182, 212, 0.14);
    animation-duration: 22s;
    animation-direction: reverse;
  }

  .photo-ring-2::after {
    top: auto;
    bottom: -5px;
    background: #06b6d4;
    box-shadow: 0 0 10px #06b6d4, 0 0 20px rgba(6, 182, 212, 0.5);
  }

  @keyframes spinRing {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 1.2rem;
    background: rgba(6, 182, 212, 0.08);
    color: #67e8f9;
    border: 1px solid rgba(6, 182, 212, 0.25);
    border-radius: 999px;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    margin-bottom: 1.75rem;
  }

  .pulse-dot {
    width: 7px;
    height: 7px;
    background: #06b6d4;
    border-radius: 50%;
    box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.6);
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.6); }
    50%       { box-shadow: 0 0 0 6px rgba(6, 182, 212, 0); }
  }

  .hero-h1 {
    font-size: clamp(2.75rem, 7vw, 5.5rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.02em;
    margin-bottom: 0.75rem;
    color: #f1f5f9;
  }

  .hero-h2 {
    font-size: clamp(1.1rem, 2.5vw, 1.6rem);
    font-weight: 300;
    color: #94a3b8;
    letter-spacing: 0.06em;
    margin-bottom: 1.5rem;
  }

  .hero-techs {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-bottom: 1.75rem;
  }

  .hero-techs span {
    font-size: 1rem;
    font-weight: 600;
    font-family: 'Courier New', monospace;
    color: #e2e8f0;
    letter-spacing: 0.04em;
  }

  .hero-techs .sep {
    color: rgba(148, 163, 184, 0.3);
    font-weight: 300;
  }

  .hero-desc {
    font-size: 1.05rem;
    color: #64748b;
    line-height: 1.75;
    max-width: 520px;
    margin: 0 auto 2.5rem;
  }

  .hero-cta-group {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  /* Desktop overrides applied via parent media query above */

  .scroll-cue {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: #334155;
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    z-index: 2;
  }

  .scroll-line {
    width: 1px;
    height: 44px;
    background: linear-gradient(to bottom, transparent, #3b82f6);
    animation: scrollFade 2.2s ease-in-out infinite;
  }

  @keyframes scrollFade {
    0%, 100% { opacity: 0.2; transform: scaleY(0.7); }
    50%       { opacity: 0.9; transform: scaleY(1); }
  }
</style>
