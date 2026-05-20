/// <reference types="cypress" />

/**
 * SUITE: Smoke Tests — psafe.com/pt-br
 * Execução rápida para CI/CD — cobre caminhos críticos.
 */

describe('SMOKE | Verificação rápida das páginas críticas', () => {
  const paginas = [
    { nome: 'Homepage',             rota: '/'                         },
    { nome: 'dfndr security',       rota: '/dfndr-security/'          },
    { nome: 'dfndr lab',            rota: '/dfndr-lab/'               },
    { nome: 'dfndr vpn',            rota: '/dfndr-vpn/'               },
    { nome: 'Ajuda',                rota: '/ajuda/'                   },
    { nome: 'Termos de Uso',        rota: '/termos-de-uso/'           },
    { nome: 'Política Privacidade', rota: '/politica-de-privacidade/' },
    { nome: 'Contrato de Licença',  rota: '/contrato-de-licenca/'     },
  ];

  paginas.forEach(({ nome, rota }) => {
    it(`SMOKE | "${nome}" retorna status 200`, () => {
      cy.request({ url: rota, failOnStatusCode: false })
        .its('status')
        .should('be.oneOf', [200, 301, 302]);
    });
  });

  it('SMOKE | Homepage carrega e exibe o nome PSafe', () => {
    cy.irPara('/');
    cy.get('body').should('contain.text', 'PSafe');
  });

  it('SMOKE | dfndr security tem link para Google Play', () => {
    cy.irPara('/dfndr-security/');
    cy.get('a[href*="play.google.com"]').should('exist');
  });

  it('SMOKE | Footer presente na homepage', () => {
    cy.irPara('/');
    cy.get('footer').should('be.visible');
  });

  it('SMOKE | Site usa HTTPS', () => {
    cy.visit('/');
    cy.url().should('include', 'https://');
  });
});
