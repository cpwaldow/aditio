// Configuração do Lighthouse CI para o projeto Astro
// Documentação: https://github.com/GoogleChrome/lighthouse-ci

/** @type {import('@lhci/cli').Config} */
module.exports = {
  ci: {
    collect: {
      // Usa o build estático gerado pelo Astro
      staticDistDir: './dist',
      numberOfRuns: 3,
      // Páginas a serem auditadas
      url: ['/', '/#plans'],
    },
    assert: {
      // Limites mínimos recomendados (ajuste conforme necessidade)
      // preset: 'lighthouse:recommended',
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
      },
    },
    upload: {
      // Armazena o resultado temporariamente (útil para local/PR manual)
      target: 'temporary-public-storage',
    },
  },
};
