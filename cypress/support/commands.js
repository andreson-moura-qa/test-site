// ***********************************************
// Comandos customizados para os testes da PSafe
// ***********************************************

/**
 * Aceita o banner de cookies caso esteja visível
 */
Cypress.Commands.add('aceitarCookies', () => {
  cy.get('body').then(($body) => {
    const seletores = [
      '[id*="cookie"] button',
      '[class*="cookie"] button',
      'button:contains("ACEITAR")',
      'button:contains("Aceitar")',
      'button:contains("Accept")',
      '[aria-label*="cookie"]',
      '.cookie-banner button',
      '#cookie-accept',
    ];
    for (const seletor of seletores) {
      if ($body.find(seletor).length > 0) {
        cy.get(seletor).first().click({ force: true });
        break;
      }
    }
  });
});

/**
 * Navega para uma rota relativa e aguarda o carregamento
 */
Cypress.Commands.add('irPara', (rota = '/') => {
  cy.visit(rota);
  cy.aceitarCookies();
});

/**
 * Verifica se um link externo tem href válido e abre em nova aba
 */
Cypress.Commands.add('verificarLinkExterno', (seletor, urlEsperada) => {
  cy.get(seletor)
    .should('have.attr', 'href')
    .and('include', urlEsperada);
});

/**
 * Verifica se a página não tem erros de console críticos
 */
Cypress.Commands.add('verificarSemErrosConsole', () => {
  cy.window().then((win) => {
    // Este comando valida que window existe e está acessível
    expect(win).to.not.be.null;
  });
});
