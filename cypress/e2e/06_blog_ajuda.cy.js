/// <reference types="cypress" />

/**
 * SUITE: Blog e Central de Ajuda — psafe.com/pt-br
 *
 * Cobre:
 *  - Listagem de posts do blog
 *  - Navegação para um post individual
 *  - Presença de categorias / tags
 *  - Central de ajuda (FAQ)
 *  - Busca (se disponível)
 */

describe('CT-019 | Blog — Listagem e Navegação', () => {
  beforeEach(() => {
    cy.irPara('/blog/');
  });

  it('CT-019-01 | Página do blog deve carregar', () => {
    cy.url().should('include', 'blog');
  });

  it('CT-019-02 | Deve exibir ao menos um artigo/post na listagem', () => {
    cy.get('article, [class*="post"], [class*="card"], .entry').should(
      'have.length.greaterThan',
      0
    );
  });

  it('CT-019-03 | Posts devem exibir título', () => {
    cy.get('article h2, article h3, [class*="post"] h2, [class*="post"] h3')
      .first()
      .should('be.visible');
  });

  it('CT-019-04 | Clique no título do post deve navegar para o artigo', () => {
    cy.get(
      'article h2 a, article h3 a, [class*="post"] h2 a, [class*="post"] a'
    )
      .first()
      .then(($link) => {
        const href = $link.attr('href');
        cy.log(`Navegando para: ${href}`);
        cy.visit(href);
        cy.get('h1').should('exist');
      });
  });

  it('CT-019-05 | Artigo individual deve exibir data de publicação', () => {
    cy.get('article h2 a, [class*="post"] a').first().then(($link) => {
      cy.visit($link.attr('href'));
      cy.get('body').invoke('text').should('match', /202[0-9]|jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez/i);
    });
  });

  it('CT-019-06 | Artigo deve ter botão/link de compartilhamento ou redes sociais', () => {
    cy.get('article h2 a, [class*="post"] a').first().then(($link) => {
      cy.visit($link.attr('href'));
      cy.get(
        'a[href*="facebook.com/sharer"], a[href*="twitter.com/intent"], a[href*="linkedin.com/sharing"], [class*="share"], [class*="social"]'
      ).should('exist');
    });
  });
});

describe('CT-020 | Central de Ajuda — FAQ e Suporte', () => {
  beforeEach(() => {
    cy.irPara('/help/');
  });

  it('CT-020-01 | Página de ajuda deve carregar', () => {
    cy.url().should('include', 'help');
  });

  it('CT-020-02 | Deve exibir categorias ou tópicos de ajuda', () => {
    cy.get('h2, h3, [class*="category"], [class*="topic"]').should(
      'have.length.greaterThan',
      0
    );
  });

  it('CT-020-03 | Deve existir link para FAQ de assinaturas', () => {
    cy.get('a').filter(($a) =>
      $a.text().toLowerCase().includes('assinatura') ||
      $a.text().toLowerCase().includes('plano') ||
      $a.attr('href')?.includes('assinatur')
    ).should('exist');
  });

  it('CT-020-04 | Deve existir link para FAQ do antivírus', () => {
    cy.get('a').filter(($a) =>
      $a.text().toLowerCase().includes('antivírus') ||
      $a.text().toLowerCase().includes('virus') ||
      $a.attr('href')?.includes('antivirus')
    ).should('exist');
  });

  it('CT-020-05 | Deve mencionar canal de atendimento (e-mail ou chat)', () => {
    cy.get('body').invoke('text').should('match', /atendimento@psafe|suporte|contato/i);
  });
});

describe('CT-021 | Busca no Blog (se disponível)', () => {
  it('CT-021-01 | Campo de busca deve aceitar texto e retornar resultados', () => {
    cy.visit('/blog/');
    cy.get('input[type="search"], input[name*="s"], input[placeholder*="busca"], input[placeholder*="pesquis"]')
      .then(($input) => {
        if ($input.length > 0) {
          cy.wrap($input).first().type('phishing{enter}');
          cy.get('body').should('contain.text', 'phishing');
        } else {
          cy.log('Campo de busca não encontrado — teste ignorado');
        }
      });
  });

  it('CT-021-02 | Busca por termo inexistente deve exibir mensagem de "sem resultados"', () => {
    cy.visit('/blog/');
    cy.get('input[type="search"], input[name*="s"]').then(($input) => {
      if ($input.length > 0) {
        cy.wrap($input).first().type('xyzxyzxyz123naoexiste{enter}');
        cy.get('body').invoke('text').should('match', /nenhum resultado|não encontrado|no results/i);
      } else {
        cy.log('Campo de busca não encontrado — teste ignorado');
      }
    });
  });
});
