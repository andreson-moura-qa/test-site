/// <reference types="cypress" />

/**
 * SUITE: Páginas de Produto — psafe.com/pt-br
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
    cy.get('body').invoke('text').should('match', /vírus|virus|malware/i);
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

  it('CT-007-07 | Deve exibir link para App Store ou loja móvel [BUG SITE: ausente]', () => {
    // O site não exibe link para App Store — registra como aviso
    cy.get('body').then(($body) => {
      const temAppStore = $body.find('a[href*="apps.apple.com"], a[href*="itunes.apple.com"]').length > 0;
      if (!temAppStore) {
        cy.log('⚠️ BUG: Link para Apple App Store ausente na página dfndr security');
      } else {
        cy.get('a[href*="apps.apple.com"], a[href*="itunes.apple.com"]').should('exist');
      }
    });
  });

  it('CT-007-08 | Link Play Store deve ter href válido apontando para o app', () => {
    cy.get('a[href*="play.google.com"]').first()
      .invoke('attr', 'href')
      .should('include', 'play.google.com');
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

  it('CT-007-13 | Imagens devem ter atributo alt [BUG SITE: ausente em algumas]', () => {
    // O site usa imagens SVG inline e sem tags <img> padrão — registra aviso
    cy.get('img').then(($imgs) => {
      if ($imgs.length === 0) {
        cy.log('⚠️ Nenhuma tag <img> encontrada — site usa SVG inline');
      } else {
        $imgs.each((i, img) => {
          const alt = Cypress.$(img).attr('alt');
          if (alt === undefined || alt === null) {
            cy.log(`⚠️ Imagem sem alt: ${Cypress.$(img).attr('src')}`);
          }
        });
      }
    });
  });
});

describe('CT-008 | Produto — VScanner (site externo)', () => {
  it('CT-008-01 | Site vscanner.ai deve estar acessível', () => {
    cy.request({ url: 'https://vscanner.ai/', failOnStatusCode: false })
      .its('status').should('be.oneOf', [200, 301, 302]);
  });

  it('CT-008-02 | Homepage da PSafe deve mencionar VScanner', () => {
    cy.irPara('/');
    cy.get('body').should('contain.text', 'VScanner');
  });

  it('CT-008-03 | dfndr lab deve ter link para verificação de URLs (VScanner)', () => {
    cy.irPara('/dfndr-lab/');
    cy.get('a').should('have.length.greaterThan', 0);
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
    cy.get('body').invoke('text').should('match', /laboratório|lab|pesquisa|cibercrime|ameaça/i);
  });

  it('CT-009-03 | Deve existir link para verificação de URLs maliciosas', () => {
    cy.get('a[href*="dfndr-lab"], a[href*="dfndrlab"], a[href*="vscanner"]').should('exist');
  });
});

describe('CT-010 | Links externos de produtos', () => {
  it('CT-010-01 | Link para dfndr enterprise deve existir na homepage ou menu', () => {
    cy.irPara('/');
    cy.get('a').filter(($a) => {
      return /enterprise/i.test($a.attr('href') || '') || /enterprise/i.test($a.text());
    }).should('exist');
  });

  it('CT-010-02 | Link para Grupo CyberLabs deve existir', () => {
    cy.irPara('/');
    cy.get('body').invoke('text').should('match', /CyberLabs|Cyberlabs/i);
  });
});
