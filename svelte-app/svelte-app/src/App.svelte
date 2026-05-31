<script>
  import Navbar from './components/Navbar.svelte';
  import Hero from './sections/Hero.svelte';
  import About from './sections/About.svelte';
  import Skills from './sections/Skills.svelte';
  import Timeline from './sections/Timeline.svelte';
  import Architecture from './sections/Architecture.svelte';
  import Projects from './sections/Projects.svelte';
  import Achievements from './sections/Achievements.svelte';
  import OpenSource from './sections/OpenSource.svelte';
  import Contact from './sections/Contact.svelte';

</script>

<div class="portfolio">
  <Navbar />
  <main>
    <Hero />
    <About />
    <Skills />
    <Timeline />
    <Architecture />
    <Projects />
    <Achievements />
    <OpenSource />
    <Contact />
  </main>

  <footer class="footer">
    <p>
      Crafted with Angular, React, and Svelte ·
      <span class="gradient-text">Chi Dao</span>
      · {new Date().getFullYear()}
    </p>
  </footer>
</div>

<style>
  .portfolio {
    background: #0f172a;
    min-height: 100vh;
  }

  main {
    position: relative;
  }

  .footer {
    text-align: center;
    padding: 2.5rem 1.5rem;
    background: #0d1929;
    border-top: 1px solid rgba(59, 130, 246, 0.08);
    font-size: 0.8rem;
    color: #334155;
    font-family: 'Courier New', monospace;
  }
</style>
