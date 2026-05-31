export const skills = [
  {
    category: 'Frontend',
    icon: '⬡',
    color: '#3b82f6',
    items: [
      { name: 'Angular', level: 95 },
      { name: 'React', level: 88 },
      { name: 'TypeScript', level: 92 },
      { name: 'JavaScript', level: 95 },
      { name: 'RxJS', level: 85 },
      { name: 'Signals', level: 80 },
    ],
  },
  {
    category: 'State Management',
    icon: '◈',
    color: '#8b5cf6',
    items: [
      { name: 'NgRx', level: 88 },
      { name: 'Redux', level: 82 },
      { name: 'Zustand', level: 78 },
    ],
  },
  {
    category: 'UI & Styling',
    icon: '◇',
    color: '#06b6d4',
    items: [
      { name: 'Angular Material', level: 90 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'SCSS', level: 92 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '◉',
    color: '#10b981',
    items: [
      { name: 'Azure', level: 80 },
      { name: 'CI/CD', level: 75 },
      { name: 'Docker', level: 72 },
      { name: 'Authentication', level: 88 },
    ],
  },
];

export const timeline = [
  {
    year: '2021',
    title: 'Fresher Software Developer',
    company: 'Bosch Global Software Technologies',
    description: 'Started my career in enterprise frontend development, building foundational skills in Angular and TypeScript in a professional engineering environment.',
    tags: ['Angular', 'TypeScript', 'HTML', 'SCSS'],
  },
  {
    year: '2022',
    title: 'Software Developer',
    company: 'Bosch Global Software Technologies',
    description: 'Led the Hugo Framework Documentation Project and delivered multiple enterprise Angular applications with complex data visualizations and workflows.',
    tags: ['Angular', 'Hugo', 'Go Templates', 'NgRx'],
  },
  {
    year: '2023',
    title: 'Senior Software Developer',
    company: 'Bosch Global Software Technologies',
    description: 'Promoted to Senior Developer. Drove frontend architecture improvements, established coding standards, and mentored junior engineers.',
    tags: ['Angular', 'Architecture', 'RxJS', 'Performance'],
  },
  {
    year: '2024',
    title: 'Senior Frontend Engineer',
    company: 'Bosch Global Software Technologies',
    description: 'Designed and implemented Azure Authentication integration across the enterprise platform, enabling seamless SSO for users.',
    tags: ['Azure AD', 'MSAL', 'OAuth 2.0', 'Security'],
  },
  {
    year: '2025',
    title: 'Senior Frontend Engineer',
    company: 'Bosch Global Software Technologies',
    description: 'Executed Angular major version upgrades, optimized bundle sizes by 40%, and led Micro Frontend Integration using single-spa.',
    tags: ['Angular 17', 'Single-SPA', 'Vite', 'Optimization'],
  },
  {
    year: '2026',
    title: 'Senior Frontend Engineer',
    company: 'Bosch Global Software Technologies',
    description: 'Expanded stack into React, built the Micro Frontend shell with multiple framework remotes (React, Vue, Angular, Svelte) all running in a single-spa shell.',
    tags: ['React', 'Vue', 'Svelte', 'Micro Frontend'],
  },
];

export const projects = [
  {
    name: 'CloudOps Monitoring Dashboard',
    role: 'Senior Frontend Developer',
    tech: ['Angular', 'TypeScript', 'WebSocket', 'RxJS', 'NgRx', 'Chart.js'],
    challenge: 'Realtime monitoring for large-scale distributed systems with hundreds of active data streams.',
    solution: 'WebSocket architecture with reactive RxJS pipelines, optimized Angular change detection, and virtualized data rendering.',
    outcome: 'Improved dashboard responsiveness by 60% and enabled monitoring of 10x more concurrent data streams.',
    color: '#3b82f6',
  },
  {
    name: 'Enterprise Search Platform',
    role: 'Frontend Developer',
    tech: ['Angular', 'TypeScript', 'Angular Material', 'NgRx', 'Elasticsearch'],
    challenge: 'Delivering sub-second search results across datasets with millions of records with complex filter combinations.',
    solution: 'Advanced client-side filtering, debounced query optimization, and progressive loading with intelligent caching.',
    outcome: 'Reduced average search latency by 70% and increased user engagement by 45%.',
    color: '#8b5cf6',
  },
  {
    name: 'Azure Authentication Portal',
    role: 'Frontend Engineer',
    tech: ['Angular', 'Azure AD', 'MSAL', 'TypeScript', 'RxJS'],
    challenge: 'Integrating enterprise SSO for a multi-application platform used by 5,000+ employees across regions.',
    solution: 'Azure AD authentication architecture using MSAL, silent token renewal, and role-based access control.',
    outcome: 'Zero-friction SSO experience with 99.9% authentication success rate across all enterprise applications.',
    color: '#10b981',
  },
];

export const achievements = [
  { label: 'Angular Upgrade Projects', value: 5, suffix: '+', icon: '↑' },
  { label: 'Enterprise Apps Delivered', value: 12, suffix: '+', icon: '⬡' },
  { label: 'Auth Implementations', value: 3, suffix: '', icon: '◉' },
  { label: 'Years of Experience', value: 5, suffix: '+', icon: '◈' },
];

export const openSource = [
  {
    name: 'Micro-Frontend Shell',
    desc: 'Single-SPA orchestrator with React, Vue, Angular, and Svelte micro-frontends deployed independently.',
    tags: ['Single-SPA', 'Vite', 'React', 'Vue', 'Angular', 'Svelte'],
    link: '#',
    color: '#3b82f6',
  },
  {
    name: 'Virtual Office App',
    desc: 'Realtime 3D virtual office using Three.js with WebSocket multiplayer, avatar system, and spatial audio.',
    tags: ['Three.js', 'WebSocket', 'React', 'Node.js'],
    link: '#',
    color: '#8b5cf6',
  },
  {
    name: 'Coffee Shop PWA',
    desc: 'Progressive Web App for a coffee shop with product catalog, cart, and order management.',
    tags: ['React', 'Vite', 'PWA', 'Tailwind'],
    link: '#',
    color: '#06b6d4',
  },
  {
    name: 'Angular Component Library',
    desc: 'Enterprise Angular component library with Angular Material customizations, theming, and Storybook docs.',
    tags: ['Angular', 'Storybook', 'SCSS', 'Angular Material'],
    link: '#',
    color: '#10b981',
  },
];

export const architectureNodes = [
  { id: 'frontend', label: 'Frontend', x: 400, y: 60, color: '#3b82f6', desc: 'Angular, React, Svelte, Vue micro-frontends orchestrated by single-spa shell' },
  { id: 'gateway', label: 'API Gateway', x: 400, y: 190, color: '#8b5cf6', desc: 'Rate limiting, request routing, load balancing, and authentication middleware' },
  { id: 'backend', label: 'Backend Services', x: 240, y: 320, color: '#06b6d4', desc: 'Domain microservices, REST APIs, GraphQL, WebSocket servers' },
  { id: 'auth', label: 'Authentication', x: 560, y: 320, color: '#10b981', desc: 'Azure AD, MSAL, OAuth 2.0, JWT tokens, RBAC policies' },
  { id: 'database', label: 'Database', x: 400, y: 450, color: '#f59e0b', desc: 'SQL Server, Redis cache, document stores, time-series data' },
  { id: 'cloud', label: 'Cloud Infrastructure', x: 400, y: 575, color: '#ef4444', desc: 'Azure services, CI/CD pipelines, Docker containers, monitoring & alerting' },
];
