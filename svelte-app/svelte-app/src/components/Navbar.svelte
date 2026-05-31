<script>
  import { onMount, onDestroy } from 'svelte';

  let scrolled = false;
  let menuOpen = false;
  let isDark = true;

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
    const saved = localStorage.getItem('chi-theme') || 'dark';
    isDark = saved === 'dark';
    document.documentElement.setAttribute('data-theme', saved);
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

  function toggleTheme() {
    isDark = !isDark;
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('chi-theme', theme);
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

    <button class="theme-btn" on:click={toggleTheme} aria-label="Toggle theme">
      {#if isDark}
        <!-- Sun icon — click to go light -->
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      {:else}
        <!-- Moon icon — click to go dark -->
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      {/if}
    </button>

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
    background: var(--nav-scrolled-bg);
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

  .theme-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: rgba(59, 130, 246, 0.08);
    border: 1px solid rgba(59, 130, 246, 0.18);
    border-radius: 0.5rem;
    color: var(--text-dim);
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }

  .theme-btn:hover {
    background: rgba(59, 130, 246, 0.16);
    border-color: rgba(59, 130, 246, 0.35);
    color: var(--blue);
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
    background: var(--mobile-menu-bg);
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
