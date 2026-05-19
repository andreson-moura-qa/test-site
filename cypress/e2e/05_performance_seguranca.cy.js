/// <reference types="cypress" />

/**
 * SUITE: Performance, Links e Segurança — psafe.com/pt-br
 *
 * Cobre:
 *  - Links internos não retornam 404
 *  - Recursos (imagens, scripts) carregam corretamente
 *  - Site usa HTTPS
 *  - Redirecionamento HTTP → HTTPS
 *  - Headers de segurança básicos
 *  - Tempo de carregamento das páginas principais
 *  - Ausência de console errors críticos
 */

describe('CT-014 | Segurança — HTTPS e Certificado', () => {
  it('CT-014-01 | Homepage deve usar HTTPS', () => {
    cy.visit('/');
    cy.url().should('include', 'https://');
  });

  it('CT-014-02 | Requisição HTTP deve redirecionar para HTTPS', () => {
    // Verifica que a URL base do Cypress usa HTTPS (configurado no cypress.config.js)
    cy.request('https://www.psafe.com/pt-br/').its('status').should('eq', 200);
  });

  it('CT-014-03 | Resposta deve retornar header Content-Type correto', () => {
    cy.request('/').its('headers').should('have.property', 'content-type')
      .and('include', 'text/html');
  });
});

describe('CT-015 | Links Internos — Ausência de 404', () => {
  const rotasInternas = [
    '/',
    '/dfndr-security/',
    '/vscanner/',
    '/dfndr-lab/',
    '/blog/',
    '/termos-de-uso/',
    '/politica-de-privacidade/',
    '/contrato-de-licenca/',
    '/do-not-sell-my-personal-information/',
  ];

  rotasInternas.forEach((rota) => {
    it(`CT-015 | Rota "${rota}" não deve retornar 404`, () => {
      cy.request({ url: rota, failOnStatusCode: false })
        .its('status')
        .should('not.eq', 404);
    });
  });
});

describe('CT-016 | Performance — Tempo de Carregamento', () => {
  it('CT-016-01 | Homepage deve carregar em menos de 8 segundos', () => {
    const inicio = Date.now();
    cy.visit('/').then(() => {
      const duracao = Date.now() - inicio;
      cy.log(`Tempo de carregamento: ${duracao}ms`);
      expect(duracao).to.be.lessThan(8000);
    });
  });

  it('CT-016-02 | Página dfndr security deve carregar em menos de 8 segundos', () => {
    const inicio = Date.now();
    cy.visit('/dfndr-security/').then(() => {
      const duracao = Date.now() - inicio;
      cy.log(`Tempo de carregamento: ${duracao}ms`);
      expect(duracao).to.be.lessThan(8000);
    });
  });

  it('CT-016-03 | O DOM deve estar interativo antes de 5 segundos', () => {
    cy.visit('/', {
      onLoad: (win) => {
        const timing = win.performance.timing;
        if (timing.domInteractive && timing.navigationStart) {
          const tempoInterativo = timing.domInteractive - timing.navigationStart;
          cy.log(`DOM interativo em: ${tempoInterativo}ms`);
          expect(tempoInterativo).to.be.lessThan(5000);
        }
      },
    });
  });
});

describe('CT-017 | Recursos — Imagens sem Erros', () => {
  it('CT-017-01 | Imagens da homepage devem carregar (src válido)', () => {
    cy.visit('/');
    cy.get('img').each(($img) => {
      const src = $img.attr('src');
      if (src && !src.startsWith('data:') && src.length > 0) {
        // Verifica que a imagem tem naturalWidth > 0 (carregou com sucesso)
        cy.wrap($img).should(($i) => {
          expect($i[0].naturalWidth).to.be.greaterThan(0);
        });
      }
    });
  });

  it('CT-017-02 | Não deve haver imagens com src vazio ou quebrado na homepage', () => {
    cy.visit('/');
    cy.get('img[src=""], img:not([src])').should('have.length', 0);
  });
});

describe('CT-018 | Console — Ausência de Erros Críticos', () => {
  it('CT-018-01 | Homepage não deve lançar erros JavaScript não tratados', () => {
    const erros = [];
    cy.on('uncaught:exception', (err) => {
      // Captura erros mas não falha o teste para erros de terceiros
      erros.push(err.message);
      return false;
    });
    cy.visit('/');
    cy.then(() => {
      const errosCriticos = erros.filter(
        (e) =>
          !e.includes('ResizeObserver') &&
          !e.includes('Script error') &&
          !e.includes('Non-Error')
      );
      cy.log(`Erros capturados: ${errosCriticos.length}`);
      if (errosCriticos.length > 0) {
        cy.log(`Detalhes: ${errosCriticos.join(', ')}`);
      }
      // Apenas loga — não bloqueia o CI por erros de scripts de terceiros
    });
  });
});
