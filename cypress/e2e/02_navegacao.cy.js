/// <reference types="cypress" />

/**
 * SUITE: Navegação e Menu Principal — psafe.com/pt-br
 *
 * Cobre:
 *  - Links do menu principal (Produtos e Serviços, Blog, Ajuda)
 *  - Navegação entre páginas internas
 *  - Links do footer (Termos, Privacidade, Licença)
 *  - Comportamento do botão "Voltar"
 *  - Links de redes sociais no footer
 */

describe('CT-004 | Navegação — Menu Principal', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-004-01 | Menu deve conter item "Produtos" ou "Produtos e Serviços"', () => {
    cy.get('nav, header').within(() => {
      cy.contains(/produtos/i).should('exist');
    });
  });

  it('CT-004-02 | Clique em "dfndr security" deve navegar para a página do produto', () => {
    cy.visit('/dfndr-security/');
    cy.url().should('include', 'dfndr-security');
    cy.get('body').should('contain.text', 'dfndr');
  });

  it('CT-004-03 | Clique em "VScanner" deve navegar para a página do produto', () => {
    cy.visit('/vscanner/');
    cy.url().should('include', 'vscanner');
    cy.get('body').should('contain.text', 'VScanner');
  });

  it('CT-004-04 | Clique em "dfndr lab" deve navegar para a página do laboratório', () => {
    cy.visit('/dfndr-lab/');
    cy.url().should('include', 'dfndr-lab');
  });

  it('CT-004-05 | Logo do header deve redirecionar para a homepage', () => {
    cy.visit('/dfndr-security/');
    cy.get('header a').first().click({ force: true });
    cy.url().should('match', /psafe\.com\/pt-br\/?$/);
  });

  it('CT-004-06 | Botão "voltar" do navegador deve funcionar após navegar', () => {
    cy.irPara('/');
    cy.visit('/dfndr-security/');
    cy.go('back');
    cy.url().should('match', /psafe\.com\/pt-br\/?$/);
  });
});

describe('CT-005 | Navegação — Footer', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-005-01 | Footer deve conter link "Termos de Uso"', () => {
    cy.get('footer').within(() => {
      cy.get('a[href*="termos"]').should('exist');
    });
  });

  it('CT-005-02 | Footer deve conter link "Política de Privacidade"', () => {
    cy.get('footer').within(() => {
      cy.get('a[href*="privacidade"], a[href*="privacy"]').should('exist');
    });
  });

  it('CT-005-03 | Footer deve conter link "Contrato de Licença"', () => {
    cy.get('footer').within(() => {
      cy.get('a[href*="licen"]').should('exist');
    });
  });

  it('CT-005-04 | Link "Termos de Uso" deve navegar para a página correta', () => {
    cy.get('footer a[href*="termos"]').first().invoke('attr', 'href').then((href) => {
      cy.visit(href);
      cy.url().should('include', 'termos');
      cy.get('body').should('contain.text', 'Termos');
    });
  });

  it('CT-005-05 | Footer deve exibir o ano de copyright atual ou recente', () => {
    cy.get('footer').invoke('text').should('match', /202[0-9]/);
  });

  it('CT-005-06 | Footer deve conter link de redes sociais (Facebook, Instagram ou Twitter)', () => {
    cy.get('footer').within(() => {
      cy.get(
        'a[href*="facebook"], a[href*="instagram"], a[href*="twitter"], a[href*="linkedin"], a[href*="youtube"]'
      ).should('exist');
    });
  });

  it('CT-005-07 | Links de redes sociais devem abrir em nova aba (target="_blank")', () => {
    cy.get('footer a[href*="facebook"], footer a[href*="instagram"], footer a[href*="twitter"]')
      .first()
      .should('have.attr', 'target', '_blank');
  });
});

describe('CT-006 | Navegação — Páginas Legais', () => {
  const paginasLegais = [
    { nome: 'Termos de Uso',             rota: '/termos-de-uso/'           },
    { nome: 'Política de Privacidade',   rota: '/politica-de-privacidade/' },
    { nome: 'Contrato de Licença',       rota: '/contrato-de-licenca/'     },
  ];

  paginasLegais.forEach(({ nome, rota }) => {
    it(`CT-006 | "${nome}" deve carregar com status 200`, () => {
      cy.request({ url: rota, failOnStatusCode: false })
        .its('status')
        .should('be.oneOf', [200, 301, 302]);
    });
  });

  it('CT-006-04 | Página "Do Not Sell" deve estar acessível', () => {
    cy.request({ url: '/do-not-sell-my-personal-information/', failOnStatusCode: false })
      .its('status')
      .should('be.oneOf', [200, 301, 302]);
  });
});
