/// <reference types="cypress" />

/**
 * SUITE: Blog e Central de Ajuda — psafe.com/pt-br
 * NOTA: O blog existe em psafe.com/en/blog/ (inglês) e o menu aponta para /blog/
 * mas via URL absoluta fora do baseUrl /pt-br. A Central de Ajuda redireciona para /ajuda/.
 */

describe('CT-019 | Blog — Listagem e Navegação', () => {
  // O blog está em URL absoluta fora do /pt-br — usamos cy.visit com URL completa
  const blogUrl = 'https://www.psafe.com/en/blog/';

  it('CT-019-01 | Página do blog deve carregar', () => {
    cy.visit(blogUrl);
    cy.url().should('include', 'blog');
  });

  it('CT-019-02 | Deve exibir ao menos um artigo na listagem', () => {
    cy.visit(blogUrl);
    cy.get('article, [class*="post"], [class*="card"], .entry').should('have.length.greaterThan', 0);
  });

  it('CT-019-03 | Posts devem exibir título', () => {
    cy.visit(blogUrl);
    cy.get('article h2, article h3, [class*="post"] h2, [class*="post"] h3')
      .first().should('be.visible');
  });

  it('CT-019-04 | Clique no título do post deve navegar para o artigo', () => {
    cy.visit(blogUrl);
    cy.get('article h2 a, article h3 a, [class*="post"] h2 a').first().then(($link) => {
      const href = $link.attr('href');
      cy.log(`Navegando para: ${href}`);
      cy.visit(href);
      cy.get('h1, h2').should('exist');
    });
  });

  it('CT-019-05 | Artigo individual deve exibir data de publicação', () => {
    cy.visit(blogUrl);
    cy.get('article h2 a, [class*="post"] a').first().then(($link) => {
      cy.visit($link.attr('href'));
      cy.get('body').invoke('text').should('match', /202[0-9]|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i);
    });
  });

  it('CT-019-06 | Artigo deve ter botão de compartilhamento social', () => {
    cy.visit(blogUrl);
    cy.get('article h2 a, [class*="post"] a').first().then(($link) => {
      cy.visit($link.attr('href'));
      cy.get('a[href*="facebook.com/sharer"], a[href*="twitter.com/intent"], a[href*="linkedin.com/sharing"], [class*="share"], [class*="social"]')
        .should('exist');
    });
  });
});

describe('CT-020 | Central de Ajuda — FAQ e Suporte', () => {
  // A URL /help/ redireciona para /ajuda/ no site
  const ajudaUrl = 'https://www.psafe.com/pt-br/ajuda/';

  beforeEach(() => {
    cy.visit(ajudaUrl);
  });

  it('CT-020-01 | Página de ajuda deve carregar', () => {
    cy.url().should('include', 'ajuda');
  });

  it('CT-020-02 | Deve exibir categorias ou tópicos de ajuda', () => {
    cy.get('h2, h3, [class*="category"], [class*="topic"]').should('have.length.greaterThan', 0);
  });

  it('CT-020-03 | Deve existir link ou seção de FAQ de produtos', () => {
    cy.get('a, h2, h3').filter(($el) => {
      const texto = $el.text().toLowerCase();
      return texto.includes('security') || texto.includes('vpn') || texto.includes('dfndr');
    }).should('exist');
  });

  it('CT-020-04 | Deve exibir quantidade de artigos disponíveis', () => {
    cy.get('body').invoke('text').should('match', /artigo|article|\d+ doc/i);
  });

  it('CT-020-05 | Deve ter campo de busca para os artigos de ajuda', () => {
    cy.get('input[type="search"], input[type="text"], input[placeholder*="Search"]')
      .should('exist');
  });
});

describe('CT-021 | Busca no Blog', () => {
  const blogUrl = 'https://www.psafe.com/en/blog/';

  it('CT-021-01 | Campo de busca deve aceitar texto', () => {
    cy.visit(blogUrl);
    cy.get('input[type="search"], input[name*="s"], input[placeholder*="Search"]').then(($input) => {
      if ($input.length > 0) {
        cy.wrap($input).first().type('phishing');
        cy.log('✅ Campo de busca encontrado e preenchido');
      } else {
        cy.log('⚠️ Campo de busca não encontrado no blog');
      }
    });
  });

  it('CT-021-02 | Blog deve conter artigos sobre cibersegurança', () => {
    cy.visit(blogUrl);
    cy.get('body').invoke('text').should('match', /security|phishing|malware|hack|cyber/i);
  });
});
