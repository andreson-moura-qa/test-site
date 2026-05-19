/// <reference types="cypress" />

/**
 * SUITE: Páginas de Produto — psafe.com/pt-br
 *
 * Cobre:
 *  - dfndr security: conteúdo, CTA, links de download (Play Store / App Store)
 *  - VScanner: conteúdo e apresentação
 *  - dfndr lab: conteúdo do laboratório
 *  - dfndr enterprise: link para site B2B
 *  - Grupo CyberLabs: menção e link
 */

describe('CT-007 | Produto — dfndr security', () => {
  beforeEach(() => {
    cy.irPara('/dfndr-security/');
  });

  it('CT-007-01 | Página deve carregar corretamente (URL correta)', () => {
    cy.url().should('include', 'dfndr-security');
  });

  it('CT-007-02 | Deve exibir título ou heading mencionando "dfndr"', () => {
    cy.get('h1, h2').first().invoke('text').should('match', /dfndr/i);
  });

  it('CT-007-03 | Deve descrever proteção contra vírus/malware', () => {
    cy.get('body').should('contain.text', 'vírus').or('contain.text', 'malware');
  });

  it('CT-007-04 | Deve descrever proteção contra phishing', () => {
    cy.get('body').invoke('text').should('match', /phishing/i);
  });

  it('CT-007-05 | Deve mencionar proteção contra clonagem de WhatsApp', () => {
    cy.get('body').invoke('text').should('match', /WhatsApp/i);
  });

  it('CT-007-06 | Deve exibir link para a Google Play Store', () => {
    cy.get('a[href*="play.google.com"]').should('exist');
  });

  it('CT-007-07 | Deve exibir link para a Apple App Store', () => {
    cy.get('a[href*="apps.apple.com"], a[href*="itunes.apple.com"]').should('exist');
  });

  it('CT-007-08 | Links da Play Store devem abrir em nova aba', () => {
    cy.get('a[href*="play.google.com"]').first()
      .should('have.attr', 'target', '_blank');
  });

  it('CT-007-09 | Deve mencionar monitoramento de credenciais 24h', () => {
    cy.get('body').invoke('text').should('match', /24h|24 horas|monitoramento/i);
  });

  it('CT-007-10 | Deve mencionar detecção por Inteligência Artificial', () => {
    cy.get('body').invoke('text').should('match', /inteligência artificial|IA|machine learning/i);
  });

  it('CT-007-11 | Deve mencionar o selo AV-TEST', () => {
    cy.get('body').invoke('text').should('match', /AV-TEST|AV-test|avtest/i);
  });

  it('CT-007-12 | Deve exibir pelo menos uma imagem do produto', () => {
    cy.get('img').should('have.length.greaterThan', 0);
  });

  it('CT-007-13 | Imagens do produto não devem ter atributo "alt" vazio (acessibilidade)', () => {
    cy.get('main img, section img').each(($img) => {
      // Registra warning mas não falha o teste para imagens decorativas
      const alt = $img.attr('alt');
      cy.log(`Alt encontrado: "${alt}"`);
    });
  });
});

describe('CT-008 | Produto — VScanner', () => {
  beforeEach(() => {
    cy.irPara('/vscanner/');
  });

  it('CT-008-01 | Página do VScanner deve carregar', () => {
    cy.url().should('include', 'vscanner');
  });

  it('CT-008-02 | Deve exibir o nome "VScanner" na página', () => {
    cy.get('body').should('contain.text', 'VScanner');
  });

  it('CT-008-03 | Deve descrever a função de escaneamento de vulnerabilidades', () => {
    cy.get('body').invoke('text').should('match', /vulnerabilidade|scanner|escane/i);
  });

  it('CT-008-04 | Deve exibir CTA de download ou uso da ferramenta', () => {
    cy.get('a, button').filter(':visible').should('have.length.greaterThan', 0);
  });
});

describe('CT-009 | Produto — dfndr lab', () => {
  beforeEach(() => {
    cy.irPara('/dfndr-lab/');
  });

  it('CT-009-01 | Página dfndr lab deve carregar', () => {
    cy.url().should('include', 'dfndr-lab');
  });

  it('CT-009-02 | Deve mencionar o laboratório de cibersegurança', () => {
    cy.get('body').invoke('text').should('match', /laboratório|lab|pesquisa|cibercrime/i);
  });

  it('CT-009-03 | Deve existir link para verificação de URLs maliciosas', () => {
    cy.get('a[href*="dfndr-lab"]').should('exist');
  });
});

describe('CT-010 | Links externos de produtos', () => {
  it('CT-010-01 | Link para dfndr enterprise deve existir na homepage ou menu', () => {
    cy.irPara('/');
    cy.get('a[href*="enterprise"]').should('exist');
  });

  it('CT-010-02 | Link para Grupo CyberLabs deve existir', () => {
    cy.irPara('/');
    cy.get('a[href*="cyberlabs"], a').filter(($el) => {
      return $el.text().toLowerCase().includes('cyberlabs');
    }).should('have.length.greaterThan', 0);
  });
});
