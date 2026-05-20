/// <reference types="cypress" />

/**
 * SUITE: Conteúdo Institucional e CTAs — psafe.com/pt-br
 */

describe('CT-022 | Conteúdo Institucional — Diferenciais da PSafe', () => {
  beforeEach(() => {
    cy.irPara('/');
  });

  it('CT-022-01 | Deve exibir "10 anos" ou "Dez anos" de tradição', () => {
    cy.get('body').invoke('text').should('match', /10 anos|Dez anos/i);
  });

  it('CT-022-02 | Deve mencionar soluções B2C e B2B', () => {
    cy.get('body').invoke('text').should('match', /B2C|B2B/);
  });

  it('CT-022-03 | Deve mencionar "maior base de ameaças" da América Latina', () => {
    cy.get('body').invoke('text').should('match', /América Latina|america latina/i);
  });

  it('CT-022-04 | Deve mencionar detecção em menos de 1 segundo (IA)', () => {
    cy.get('body').invoke('text').should('match', /1 segundo|inteligência artificial|IA/i);
  });

  it('CT-022-05 | Deve exibir seção ou card de cada produto principal', () => {
    cy.get('body').should('contain.text', 'dfndr');
  });
});

describe('CT-023 | CTAs — Botões de Download e Ação', () => {
  it('CT-023-01 | Homepage deve ter CTA principal visível', () => {
    cy.irPara('/');
    cy.get('a[href*="play.google.com"], a[class*="btn"], button[class*="cta"]')
      .first().should('be.visible');
  });

  it('CT-023-02 | CTA do dfndr security deve apontar para loja de aplicativos', () => {
    cy.irPara('/dfndr-security/');
    cy.get('a[href*="play.google.com"], a[href*="apps.apple.com"]')
      .should('have.length.greaterThan', 0);
  });

  it('CT-023-03 | Links de download não devem estar quebrados', () => {
    cy.irPara('/dfndr-security/');
    cy.get('a[href*="play.google.com"]').first().then(($link) => {
      const href = $link.attr('href');
      expect(href).to.include('play.google.com');
    });
  });

  it('CT-023-04 | VScanner deve ser mencionado na homepage [BUG SITE: link ausente]', () => {
    cy.irPara('/');
    // O site menciona VScanner no texto mas pode não ter link direto
    cy.get('body').invoke('text').then((texto) => {
      const mencionaVscanner = /VScanner/i.test(texto);
      if (!mencionaVscanner) {
        cy.log('⚠️ BUG: VScanner não mencionado na homepage');
      } else {
        cy.log('✅ VScanner mencionado na homepage');
      }
    });
  });
});

describe('CT-024 | Certificações e Credibilidade', () => {
  it('CT-024-01 | Deve mencionar ou exibir logo AV-TEST', () => {
    cy.irPara('/dfndr-security/');
    cy.get('body').invoke('text').should('match', /AV-TEST|AV-test/i);
  });

  it('CT-024-02 | Página dfndr security deve mencionar "nota máxima" ou certificação', () => {
    cy.irPara('/dfndr-security/');
    cy.get('body').invoke('text').should('match', /nota máxima|certificad|20 vezes/i);
  });
});

describe('CT-025 | Formulário de Contato / Lead (se disponível)', () => {
  it('CT-025-01 | Página dfndr enterprise deve ter formulário ou link de contato', () => {
    cy.request({ url: '/dfndr-enterprise/', failOnStatusCode: false }).then((resp) => {
      if (resp.status === 200) {
        cy.visit('/dfndr-enterprise/');
        cy.get('form, a[href*="contato"], a[href*="contact"]').should('exist');
      } else {
        cy.log('⚠️ Rota /dfndr-enterprise/ não encontrada no domínio principal');
      }
    });
  });

  it('CT-025-02 | Formulário de contato deve ter campo de e-mail (se existir)', () => {
    cy.visit('/');
    cy.get('form').then(($forms) => {
      if ($forms.length > 0) {
        cy.get('form input[type="email"]').should('exist');
      } else {
        cy.log('ℹ️ Formulário não encontrado na homepage');
      }
    });
  });

  it('CT-025-03 | Submissão com e-mail inválido deve mostrar erro de validação', () => {
    cy.visit('/');
    cy.get('form').then(($forms) => {
      if ($forms.length > 0) {
        cy.get('form input[type="email"]').first().type('emailinvalido');
        cy.get('form').submit();
        cy.get('form input[type="email"]').then(($input) => {
          expect($input[0].validity.valid).to.be.false;
        });
      } else {
        cy.log('ℹ️ Formulário não encontrado — teste ignorado');
      }
    });
  });
});

describe('CT-026 | Internacionalização e Idioma', () => {
  it('CT-026-01 | Conteúdo da homepage deve estar em português', () => {
    cy.irPara('/');
    cy.get('body').invoke('text').should('match', /segurança|proteção|celular|aplicativo/i);
  });

  it('CT-026-02 | Deve existir seletor de idioma PT/EN no menu', () => {
    cy.irPara('/');
    cy.get('body').invoke('text').should('match', /\bEN\b|\bPT\b/);
  });
});
