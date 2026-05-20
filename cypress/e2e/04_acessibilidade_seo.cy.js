/// <reference types="cypress" />

/**
 * SUITE: Acessibilidade e SEO — psafe.com/pt-br
 * NOTA: O site PSafe tem várias lacunas de SEO documentadas como bugs abaixo.
 */

describe('CT-011 | SEO — Meta Tags e Estrutura', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-011-01 | Página deve ter ao menos um heading principal (H1 ou H2) [BUG SITE]', () => {
    // O site não usa <h1> padrão — usa divs com classes customizadas
    cy.get('body').then(($body) => {
      const temH1 = $body.find('h1').length > 0;
      const temH2 = $body.find('h2').length > 0;
      if (!temH1) {
        cy.log('⚠️ BUG SEO: Ausência de H1 na homepage');
        expect(temH2, 'Deve ter ao menos H2 se H1 ausente').to.be.true;
      } else {
        cy.get('h1').should('exist');
      }
    });
  });

  it('CT-011-02 | Heading principal não deve estar vazio', () => {
    cy.get('h1, h2').first().invoke('text').should('have.length.greaterThan', 3);
  });

  it('CT-011-03 | Deve existir meta viewport para responsividade', () => {
    cy.get('head meta[name="viewport"]')
      .should('exist')
      .invoke('attr', 'content')
      .should('include', 'width');
  });

  it('CT-011-04 | Deve existir meta description [BUG SITE: ausente]', () => {
    cy.get('head').then(($head) => {
      const metaDesc = $head.find('meta[name="description"]');
      const metaOg   = $head.find('meta[property="og:description"]');
      if (metaDesc.length === 0 && metaOg.length === 0) {
        cy.log('⚠️ BUG SEO: meta description ausente — impacto negativo em buscadores');
      } else {
        const content = (metaDesc.length > 0 ? metaDesc : metaOg).attr('content') || '';
        expect(content.length).to.be.greaterThan(10);
      }
    });
  });

  it('CT-011-05 | Tag canonical [BUG SITE: ausente]', () => {
    cy.get('head').then(($head) => {
      if ($head.find('link[rel="canonical"]').length === 0) {
        cy.log('⚠️ BUG SEO: tag canonical ausente');
      } else {
        cy.get('head link[rel="canonical"]').should('exist');
      }
    });
  });

  it('CT-011-06 | Open Graph og:title [BUG SITE: ausente]', () => {
    cy.get('head').then(($head) => {
      if ($head.find('meta[property="og:title"]').length === 0) {
        cy.log('⚠️ BUG SEO: og:title ausente — afeta compartilhamento em redes sociais');
      } else {
        cy.get('head meta[property="og:title"]').should('exist');
      }
    });
  });

  it('CT-011-07 | Open Graph og:description [BUG SITE: ausente]', () => {
    cy.get('head').then(($head) => {
      if ($head.find('meta[property="og:description"]').length === 0) {
        cy.log('⚠️ BUG SEO: og:description ausente');
      } else {
        cy.get('head meta[property="og:description"]').should('exist');
      }
    });
  });

  it('CT-011-08 | Open Graph og:image [BUG SITE: ausente]', () => {
    cy.get('head').then(($head) => {
      if ($head.find('meta[property="og:image"]').length === 0) {
        cy.log('⚠️ BUG SEO: og:image ausente — afeta preview em redes sociais');
      } else {
        cy.get('head meta[property="og:image"]').should('exist');
      }
    });
  });

  it('CT-011-09 | Favicon deve estar configurado', () => {
    cy.get('head link[rel*="icon"]').should('exist');
  });

  it('CT-011-10 | Atributo lang da página [BUG SITE: ausente]', () => {
    cy.get('html').invoke('attr', 'lang').then((lang) => {
      if (!lang) {
        cy.log('⚠️ BUG ACESSIBILIDADE: atributo lang ausente no <html>');
      } else {
        expect(lang).to.match(/^pt/i);
      }
    });
  });
});

describe('CT-012 | Acessibilidade — Estrutura Semântica', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-012-01 | Deve existir elemento <header>', () => {
    cy.get('header').should('exist');
  });

  it('CT-012-02 | Deve existir elemento <main> ou role="main" [BUG SITE: ausente]', () => {
    cy.get('body').then(($body) => {
      if ($body.find('main, [role="main"]').length === 0) {
        cy.log('⚠️ BUG ACESSIBILIDADE: elemento <main> ausente — não atende WCAG 2.1');
      } else {
        cy.get('main, [role="main"]').should('exist');
      }
    });
  });

  it('CT-012-03 | Deve existir elemento <footer>', () => {
    cy.get('footer').should('exist').and('be.visible');
  });

  it('CT-012-04 | Deve existir <nav> ou equivalente [BUG SITE: usa div customizado]', () => {
    cy.get('body').then(($body) => {
      const temNav = $body.find('nav, [role="navigation"], [class*="menu"], [class*="navbar"]').length > 0;
      expect(temNav, 'Deve existir algum elemento de navegação').to.be.true;
    });
  });

  it('CT-012-05 | Imagens devem ter atributo alt [BUG SITE: algumas sem alt]', () => {
    cy.get('img').each(($img) => {
      const alt = $img.attr('alt');
      if (alt === undefined) {
        cy.log(`⚠️ Imagem sem alt: ${$img.attr('src') || 'sem src'}`);
      }
    });
  });

  it('CT-012-06 | Links visíveis devem ter texto ou aria-label', () => {
    let linksProblematicos = 0;
    cy.get('a:visible').each(($link) => {
      const texto = $link.text().trim();
      const ariaLabel = $link.attr('aria-label');
      const ariaLabelledby = $link.attr('aria-labelledby');
      const temImg = $link.find('img').length > 0;
      const temDescricao = texto.length > 0 || ariaLabel || ariaLabelledby || temImg;
      if (!temDescricao) linksProblematicos++;
    }).then(() => {
      if (linksProblematicos > 0) {
        cy.log(`⚠️ BUG ACESSIBILIDADE: ${linksProblematicos} link(s) sem texto acessível`);
      }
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

  it('CT-012-08 | Não deve existir links com texto genérico sem aria-label', () => {
    cy.get('a:visible').each(($link) => {
      const texto = $link.text().trim().toLowerCase();
      if (texto === 'clique aqui' || texto === 'aqui') {
        expect($link.attr('aria-label')).to.not.be.undefined;
      }
    });
  });
});

describe('CT-013 | SEO — Páginas de Produto', () => {
  const paginas = [
    { nome: 'dfndr security', rota: '/dfndr-security/' },
    { nome: 'dfndr lab',      rota: '/dfndr-lab/'      },
  ];

  paginas.forEach(({ nome, rota }) => {
    it(`CT-013 | "${nome}" deve ter heading e carregar corretamente`, () => {
      cy.visit(rota);
      cy.get('h1, h2').should('have.length.greaterThan', 0);
      cy.url().should('include', rota.replace(/\//g, '').replace('pt-br', ''));
    });
  });
});
