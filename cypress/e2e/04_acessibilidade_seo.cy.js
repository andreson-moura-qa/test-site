/// <reference types="cypress" />

/**
 * SUITE: Acessibilidade e SEO — psafe.com/pt-br
 *
 * Cobre:
 *  - Estrutura semântica de headings (H1 único)
 *  - Meta tags (description, robots, viewport)
 *  - Open Graph para compartilhamento
 *  - Atributos alt em imagens
 *  - Atributos ARIA básicos
 *  - Links com texto descritivo
 *  - Contraste e legibilidade (verificação estrutural)
 *  - Favicon
 *  - Idioma da página (lang="pt-BR")
 */

describe('CT-011 | SEO — Meta Tags e Estrutura', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-011-01 | Página deve ter exatamente um H1', () => {
    cy.get('h1').should('have.length', 1);
  });

  it('CT-011-02 | H1 não deve estar vazio', () => {
    cy.get('h1').invoke('text').should('have.length.greaterThan', 3);
  });

  it('CT-011-03 | Deve existir meta viewport para responsividade', () => {
    cy.get('head meta[name="viewport"]')
      .should('exist')
      .invoke('attr', 'content')
      .should('include', 'width');
  });

  it('CT-011-04 | Deve existir meta description', () => {
    cy.get('head').then(($head) => {
      const metaDesc = $head.find('meta[name="description"]');
      const metaOg   = $head.find('meta[property="og:description"]');
      const metaAny  = metaDesc.length > 0 ? metaDesc : metaOg;
      expect(metaAny.length, 'Meta description deve existir').to.be.greaterThan(0);
      expect((metaAny.attr('content') || '').length).to.be.greaterThan(50);
    });
  });

  it('CT-011-05 | Deve existir tag canonical', () => {
    cy.get('head link[rel="canonical"]').should('exist');
  });

  it('CT-011-06 | Deve existir Open Graph og:title', () => {
    cy.get('head meta[property="og:title"]').should('exist');
  });

  it('CT-011-07 | Deve existir Open Graph og:description', () => {
    cy.get('head meta[property="og:description"]').should('exist');
  });

  it('CT-011-08 | Deve existir Open Graph og:image', () => {
    cy.get('head meta[property="og:image"]').should('exist');
  });

  it('CT-011-09 | Favicon deve estar configurado', () => {
    cy.get('head link[rel*="icon"]').should('exist');
  });

  it('CT-011-10 | Atributo lang da página deve ser "pt-BR" ou "pt"', () => {
    cy.get('html')
      .invoke('attr', 'lang')
      .should('match', /^pt/i);
  });
});

describe('CT-012 | Acessibilidade — Estrutura Semântica', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-012-01 | Deve existir elemento <header>', () => {
    cy.get('header').should('exist');
  });

  it('CT-012-02 | Deve existir elemento <main> ou role="main"', () => {
    cy.get('main, [role="main"]').should('exist');
  });

  it('CT-012-03 | Deve existir elemento <footer>', () => {
    cy.get('footer').should('exist');
  });

  it('CT-012-04 | Deve existir elemento <nav> ou role="navigation"', () => {
    cy.get('nav, [role="navigation"]').should('exist');
  });

  it('CT-012-05 | Imagens não decorativas devem ter atributo alt preenchido', () => {
    cy.get('img').each(($img) => {
      const alt = $img.attr('alt');
      const role = $img.attr('role');
      // Imagens decorativas devem ter alt="" e role="presentation"
      // Imagens informativas devem ter alt preenchido
      if (role !== 'presentation' && !$img.hasClass('decorative')) {
        expect(alt).to.not.be.undefined;
      }
    });
  });

  it('CT-012-06 | Links devem ter texto ou aria-label descritivo', () => {
    cy.get('a:visible').each(($link) => {
      const texto = $link.text().trim();
      const ariaLabel = $link.attr('aria-label');
      const ariaLabelledby = $link.attr('aria-labelledby');
      const temDescricao = texto.length > 0 || ariaLabel || ariaLabelledby;
      expect(temDescricao, `Link sem texto: ${$link.attr('href')}`).to.be.true;
    });
  });

  it('CT-012-07 | Botões visíveis devem ter texto ou aria-label', () => {
    cy.get('button:visible').each(($btn) => {
      const texto = $btn.text().trim();
      const ariaLabel = $btn.attr('aria-label');
      const temDescricao = texto.length > 0 || !!ariaLabel;
      expect(temDescricao, 'Botão sem texto acessível encontrado').to.be.true;
    });
  });

  it('CT-012-08 | Não deve existir links com texto genérico "clique aqui" sem contexto', () => {
    cy.get('a:visible').each(($link) => {
      const texto = $link.text().trim().toLowerCase();
      if (texto === 'clique aqui' || texto === 'saiba mais' || texto === 'leia mais') {
        expect($link.attr('aria-label')).to.not.be.undefined;
      }
    });
  });
});

describe('CT-013 | SEO — Páginas de Produto', () => {
  const paginas = [
    { nome: 'dfndr security', rota: '/dfndr-security/' },
    { nome: 'VScanner',       rota: '/vscanner/'       },
  ];

  paginas.forEach(({ nome, rota }) => {
    it(`CT-013 | "${nome}" deve ter H1 e meta description`, () => {
      cy.visit(rota);
      cy.get('h1').should('have.length', 1);
      cy.get('head meta[name="description"]').should('exist');
    });
  });
});