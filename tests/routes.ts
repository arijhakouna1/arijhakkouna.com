// Every route of the site, used by the test suites.
export const routes = [
  { path: '/', name: 'home' },
  { path: '/services', name: 'services' },
  { path: '/challenges', name: 'challenges' },
  { path: '/challenges/migration', name: 'challenge-migration' },
  { path: '/challenges/storage', name: 'challenge-storage' },
  { path: '/challenges/release', name: 'challenge-release' },
  { path: '/challenges/appliance', name: 'challenge-appliance' },
  { path: '/challenges/network', name: 'challenge-network' },
  { path: '/experience', name: 'experience' },
  { path: '/labs', name: 'labs' },
  { path: '/about', name: 'about' },
  { path: '/contact', name: 'contact' },
  { path: '/404', name: '404' },
] as const;
