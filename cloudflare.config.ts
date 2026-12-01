import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '8209d4194cbe49a2337a58d13b3ebf42',
  worker: {
    name: 'itube',
    compatibilityDate: '2026-12-01',
    workersDev: true,
    domains: ['itube.ilhammsptr.web.id'],
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
