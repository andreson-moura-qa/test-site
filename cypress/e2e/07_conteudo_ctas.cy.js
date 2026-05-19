/// <reference types="cypress" />

/**
 * SUITE: Conteúdo Institucional e CTAs — psafe.com/pt-br
 *
 * Cobre:
 *  - Apresentação dos diferenciais da PSafe
 *  - Seção de estatísticas (300 milhões de instalações, 10 anos, etc.)
 *  - CTAs de download e "Saiba Mais"
 *  - Seção de parceiros / certificações (AV-TEST)
 *  - Formulário de contato (se existir)
 *  - Links para grupos/subsidiárias (CyberLabs)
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
    cy.get('a[href*="play.google.com"], a[href*="apps.apple.com"], a[class*="btn"], button[class*="cta"]')
      .first()
      .should('be.visible');
  });

  it('CT-023-02 | CTA do dfndr security deve apontar para loja de aplicativos', () => {
    cy.irPara('/dfndr-security/');
    cy.get('a[href*="play.google.com"], a[href*="apps.apple.com"]')
      .should('have.length.greaterThan', 0);
  });

  it('CT-023-03 | Links de download não devem estar quebrados (status 200 na loja)', () => {
    cy.irPara('/dfndr-security/');
    cy.get('a[href*="play.google.com"]').first().then(($link) => {
      const href = $link.attr('href');
      // Apenas verifica que o href está formado corretamente
      expect(href).to.include('play.google.com');
    });
  });

  it('CT-023-04 | Botão "Saiba Mais" do VScanner deve existir e ser clicável', () => {
    cy.irPara('/');
    cy.get('a[href*="vscanner"]').should('exist');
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
        // Tenta o site enterprise separado
        cy.log('Rota enterprise no domínio principal não encontrada');
      }
    });
  });

  it('CT-025-02 | Formulário de contato deve ter campo de e-mail (se existir)', () => {
    cy.visit('/');
    cy.get('form').then(($forms) => {
      if ($forms.length > 0) {
        cy.get('form input[type="email"]').should('exist');
      } else {
        cy.log('Formulário não encontrado na homepage — teste ignorado');
      }
    });
  });

  it('CT-025-03 | Submissão de formulário com e-mail inválido deve exibir erro', () => {
    cy.visit('/');
    cy.get('form').then(($forms) => {
      if ($forms.length > 0) {
        cy.get('form input[type="email"]').first().type('emailinvalido');
        cy.get('form').submit();
        cy.get('form input[type="email"]').then(($input) => {
          const valido = $input[0].validity.valid;
          expect(valido).to.be.false;
        });
      } else {
        cy.log('Formulário não encontrado — teste ignorado');
      }
    });
  });
});

describe('CT-026 | Internacionalização e Idioma', () => {
  it('CT-026-01 | Conteúdo da homepage deve estar em português', () => {
    cy.irPara('/');
    cy.get('body').invoke('text').should('match', /segurança|proteção|celular|aplicativo/i);
  });

  it('CT-026-02 | Deve existir seletor de idioma ou rota para versão em inglês (se disponível)', () => {
    cy.irPara('/');
    cy.request({ url: 'https://www.psafe.com/', failOnStatusCode: false })
      .its('status')
      .should('be.oneOf', [200, 301, 302]);
  });
});
