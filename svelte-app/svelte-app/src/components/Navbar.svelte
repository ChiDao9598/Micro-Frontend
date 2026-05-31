<script>
  import { onMount, onDestroy } from 'svelte';

  let scrolled = false;
  let menuOpen = false;

  const links = [
    { label: 'About',          href: '#about' },
    { label: 'Skills',         href: '#skills' },
    { label: 'Timeline',       href: '#timeline' },
    { label: 'Architecture',   href: '#architecture' },
    { label: 'Projects',       href: '#projects' },
    { label: 'Contact',        href: '#contact' },
  ];

  function onScroll() {
    scrolled = window.scrollY > 40;
  }

  onMount(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
  });

  onDestroy(() => {
    window.removeEventListener('scroll', onScroll);
  });

  function navigate(href) {
    menuOpen = false;
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<nav class="nav" class:scrolled>
  <div class="nav-inner">
    <a href="#top" class="nav-logo" on:click|preventDefault={() => navigate('#top')}>
      <span class="logo-bracket">&lt;</span>Chi Dao<span class="logo-bracket">/&gt;</span>
    </a>

    <ul class="nav-links">
      {#each links as link}
        <li>
          <a href={link.href} on:click|preventDefault={() => navigate(link.href)}>
            {link.label}
          </a>
        </li>
      {/each}
    </ul>

    <a href="#contact" class="nav-cta" on:click|preventDefault={() => navigate('#contact')}>
      Hire Me
    </a>

    <button class="menu-btn" on:click={() => (menuOpen = !menuOpen)} aria-label="Toggle menu">
      <span class:open={menuOpen}></span>
      <span class:open={menuOpen}></span>
      <span class:open={menuOpen}></span>
    </button>
  </div>

  {#if menuOpen}
    <div class="mobile-menu">
      {#each links as link}
        <a href={link.href} on:click|preventDefault={() => navigate(link.href)}>{link.label}</a>
      {/each}
      <a href="#contact" class="mobile-cta" on:click|preventDefault={() => navigate('#contact')}>Hire Me</a>
    </div>
  {/if}
</nav>

<style>
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    transition: background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease;
    border-bottom: 1px solid transparent;
  }

  .nav.scrolled {
    background: rgba(5, 12, 26, 0.88);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom-color: rgba(59, 130, 246, 0.12);
  }

  .nav-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  @media (min-width: 768px) {
    .nav-inner { padding: 1rem 2.5rem; }
  }

  .nav-logo {
    font-size: 1.1rem;
    font-weight: 700;
    color: #e2e8f0;
    text-decoration: none;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .logo-bracket {
    color: #3b82f6;
  }

  .nav-links {
    display: none;
    list-style: none;
    gap: 0.25rem;
    flex: 1;
    justify-content: center;
  }

  @media (min-width: 768px) {
    .nav-links { display: flex; }
  }

  .nav-links a {
    display: block;
    padding: 0.4rem 0.85rem;
    color: #94a3b8;
    text-decoration: none;
    font-size: 0.88rem;
    font-weight: 500;
    border-radius: 0.5rem;
    transition: color 0.2s, background 0.2s;
  }

  .nav-links a:hover {
    color: #e2e8f0;
    background: rgba(255, 255, 255, 0.05);
  }

  .nav-cta {
    display: none;
    padding: 0.5rem 1.25rem;
    background: linear-gradient(135deg, #1e40af, #2563eb);
    color: white;
    font-size: 0.88rem;
    font-weight: 600;
    border-radius: 0.5rem;
    text-decoration: none;
    white-space: nowrap;
    flex-shrink: 0;
    box-shadow: 0 0 16px rgba(37, 99, 235, 0.35);
    transition: box-shadow 0.3s, transform 0.2s;
  }

  @media (min-width: 768px) {
    .nav-cta { display: block; }
  }

  .nav-cta:hover {
    box-shadow: 0 0 24px rgba(37, 99, 235, 0.55);
    transform: translateY(-1px);
  }

  .menu-btn {
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    margin-left: auto;
    padding: 0.25rem;
  }

  @media (min-width: 768px) {
    .menu-btn { display: none; }
  }

  .menu-btn span {
    display: block;
    width: 22px;
    height: 2px;
    background: #94a3b8;
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  .menu-btn span.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .menu-btn span.open:nth-child(2) { opacity: 0; }
  .menu-btn span.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    background: rgba(5, 12, 26, 0.96);
    backdrop-filter: blur(16px);
    border-top: 1px solid rgba(59, 130, 246, 0.12);
    padding: 1rem 1.5rem;
    gap: 0.25rem;
  }

  @media (min-width: 768px) {
    .mobile-menu { display: none; }
  }

  .mobile-menu a {
    padding: 0.75rem 1rem;
    color: #94a3b8;
    text-decoration: none;
    font-size: 0.95rem;
    border-radius: 0.5rem;
    transition: color 0.2s, background 0.2s;
  }

  .mobile-menu a:hover {
    color: #e2e8f0;
    background: rgba(255, 255, 255, 0.05);
  }

  .mobile-cta {
    margin-top: 0.5rem;
    text-align: center;
    background: linear-gradient(135deg, #1e40af, #2563eb) !important;
    color: white !important;
    font-weight: 600 !important;
  }
</style>
