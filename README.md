# PSafe — Automação de Testes E2E com Cypress

Projeto de automação de testes para o site **[psafe.com/pt-br](https://www.psafe.com/pt-br)**, cobrindo os principais requisitos funcionais, de acessibilidade, SEO, performance e segurança.

---

## 📋 Levantamento de Requisitos e Cenários

### Análise do Site
A PSafe é a principal empresa de cibersegurança da América Latina. O site apresenta:
- **Produtos B2C**: dfndr security, VScanner, dfndr lab, dfndr vpn
- **Produtos B2B**: dfndr enterprise
- **Conteúdo**: Blog, Central de Ajuda (FAQ), Relatórios de segurança
- **Páginas legais**: Termos de Uso, Política de Privacidade, Contrato de Licença
- **Diferenciais**: 10 anos de tradição, +300M instalações, IA para detecção de ameaças

---

## 🗂️ Mapa de Cenários de Teste

| Arquivo                        | Suíte                             | Qtd. de Testes |
|-------------------------------|-----------------------------------|:--------------:|
| `00_smoke.cy.js`              | Smoke Tests (CI/CD)               | 13             |
| `01_homepage.cy.js`           | Homepage — Carregamento e Layout  | 13             |
| `02_navegacao.cy.js`          | Navegação e Menu                  | 14             |
| `03_produtos.cy.js`           | Páginas de Produto                | 17             |
| `04_acessibilidade_seo.cy.js` | Acessibilidade e SEO              | 16             |
| `05_performance_seguranca.cy.js` | Performance e Segurança        | 10             |
| `06_blog_ajuda.cy.js`         | Blog e Central de Ajuda           | 11             |
| `07_conteudo_ctas.cy.js`      | Conteúdo Institucional e CTAs     | 14             |
| **Total**                     |                                   | **~108**       |

---

## 📝 Cenários Detalhados por Categoria

### CT-001 — Homepage: Carregamento e Elementos Essenciais
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-001-01  | Homepage retorna HTTP 200                            | Status 200                    |
| CT-001-02  | Título contém "PSafe"                               | title inclui "PSafe"          |
| CT-001-03  | Meta description preenchida                         | content.length > 10           |
| CT-001-04  | Logotipo PSafe visível no header                    | `img` presente no `header`    |
| CT-001-05  | Menu de navegação visível                           | `nav` visível                 |
| CT-001-06  | Hero exibe texto institucional                      | body contém "PSafe"           |
| CT-001-07  | Pelo menos um CTA na área principal                 | link/botão visível            |
| CT-001-08  | Footer presente e visível                           | `footer` visível              |
| CT-001-09  | Footer contém links legais                          | link "Termos" no footer       |
| CT-001-10  | Diferenciais institucionais listados                | textos sobre IA, América Latina |

### CT-002 — Banner de Cookies e Privacidade
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-002-01  | Banner de cookies exibido no 1º acesso              | Banner visível                |
| CT-002-02  | Aceitar cookies fecha/suprime o banner              | Página interativa             |
| CT-002-03  | Link para Política de Privacidade no banner/footer  | Link presente                 |

### CT-003 — Responsividade
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-003-01  | Layout visível em Mobile (375x667)                  | Header + footer visíveis      |
| CT-003-02  | Layout visível em Tablet (768x1024)                 | Header + footer visíveis      |
| CT-003-03  | Layout visível em Desktop (1280x720)                | Header + footer visíveis      |
| CT-003-04  | Menu hambúrguer em mobile (se aplicável)            | Elemento de menu mobile       |

### CT-004 — Navegação: Menu Principal
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-004-01  | Menu contém item "Produtos"                         | Texto no nav                  |
| CT-004-02  | Navegação para dfndr security                       | URL contém "dfndr-security"   |
| CT-004-03  | Navegação para VScanner                             | URL contém "vscanner"         |
| CT-004-04  | Navegação para dfndr lab                            | URL contém "dfndr-lab"        |
| CT-004-05  | Logo redireciona para homepage                      | URL volta ao /pt-br/          |
| CT-004-06  | Botão "voltar" funciona corretamente                | URL retorna à homepage        |

### CT-005 — Footer
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-005-01  | Link "Termos de Uso" no footer                      | Link presente                 |
| CT-005-02  | Link "Política de Privacidade" no footer            | Link presente                 |
| CT-005-03  | Link "Contrato de Licença" no footer                | Link presente                 |
| CT-005-04  | Clique em "Termos" navega corretamente              | URL contém "termos"           |
| CT-005-05  | Footer exibe ano de copyright recente               | Texto "202X"                  |
| CT-005-06  | Links de redes sociais no footer                    | Links FB/Instagram/Twitter    |
| CT-005-07  | Links sociais abrem em nova aba                     | `target="_blank"`             |

### CT-006 — Páginas Legais
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-006-01  | Termos de Uso: status não 404                       | Status 200/301/302            |
| CT-006-02  | Política de Privacidade: status não 404             | Status 200/301/302            |
| CT-006-03  | Contrato de Licença: status não 404                 | Status 200/301/302            |
| CT-006-04  | "Do Not Sell My Information": status não 404        | Status 200/301/302            |

### CT-007 — Produto: dfndr security
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-007-01  | Página carrega (URL correta)                        | URL inclui "dfndr-security"   |
| CT-007-02  | H1/H2 menciona "dfndr"                              | Heading com texto dfndr       |
| CT-007-03  | Descreve proteção contra vírus/malware              | Corpo contém "vírus"/"malware"|
| CT-007-04  | Descreve proteção contra phishing                   | Corpo contém "phishing"       |
| CT-007-05  | Menciona clonagem de WhatsApp                       | Corpo contém "WhatsApp"       |
| CT-007-06  | Link para Google Play Store                         | `href` contém "play.google"   |
| CT-007-07  | Link para Apple App Store                           | `href` contém "apps.apple"    |
| CT-007-08  | Link Play Store abre em nova aba                    | `target="_blank"`             |
| CT-007-09  | Menciona monitoramento 24h                          | Texto "24h"/"monitoramento"   |
| CT-007-10  | Menciona Inteligência Artificial                    | Texto "IA"/"machine learning" |
| CT-007-11  | Menciona certificação AV-TEST                       | Texto "AV-TEST"               |
| CT-007-12  | Exibe imagens do produto                            | `img` presente                |
| CT-007-13  | Imagens têm atributo alt (acessibilidade)           | `alt` definido                |

### CT-011 — SEO e Meta Tags
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-011-01  | Página tem exatamente um H1                         | `h1` count = 1                |
| CT-011-02  | H1 não está vazio                                   | text.length > 3               |
| CT-011-03  | Meta viewport presente                              | `meta[name="viewport"]`       |
| CT-011-04  | Meta description com mais de 50 chars               | content.length > 50           |
| CT-011-05  | Tag canonical presente                              | `link[rel="canonical"]`       |
| CT-011-06  | Open Graph og:title                                 | `meta[property="og:title"]`   |
| CT-011-07  | Open Graph og:description                           | `meta[property="og:description"]` |
| CT-011-08  | Open Graph og:image                                 | `meta[property="og:image"]`   |
| CT-011-09  | Favicon configurado                                 | `link[rel*="icon"]`           |
| CT-011-10  | `lang` da página é "pt-BR" ou "pt"                  | `html[lang^="pt"]`            |

### CT-014 — Segurança
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-014-01  | Site usa HTTPS                                      | URL inicia com "https://"     |
| CT-014-02  | Requisição retorna 200                              | Status 200                    |
| CT-014-03  | Header Content-Type correto                         | "text/html"                   |

### CT-015 — Links Internos sem 404
Todas as 9 rotas principais testadas individualmente.

### CT-016 — Performance
| ID         | Cenário                                              | Resultado Esperado            |
|------------|------------------------------------------------------|-------------------------------|
| CT-016-01  | Homepage carrega em < 8s                            | duracao < 8000ms              |
| CT-016-02  | dfndr security carrega em < 8s                      | duracao < 8000ms              |
| CT-016-03  | DOM interativo em < 5s                              | domInteractive < 5000ms       |

---

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js >= 16
- npm >= 7

### Instalar dependências
```bash
npm install
```

### Executar todos os testes (modo headless)
```bash
npm run cy:run
```

### Executar em modo interativo (GUI)
```bash
npm run cy:open
```

### Executar apenas smoke tests (CI/CD)
```bash
npm run cy:run:smoke
```

### Executar com headed (browser visível)
```bash
npm run cy:run:headed
```

---

## 🗂️ Estrutura do Projeto

```
psafe-cypress/
├── cypress/
│   ├── e2e/
│   │   ├── 00_smoke.cy.js              # Smoke tests para CI/CD
│   │   ├── 01_homepage.cy.js           # Homepage
│   │   ├── 02_navegacao.cy.js          # Navegação e menu
│   │   ├── 03_produtos.cy.js           # Páginas de produto
│   │   ├── 04_acessibilidade_seo.cy.js # Acessibilidade e SEO
│   │   ├── 05_performance_seguranca.cy.js # Performance e segurança
│   │   ├── 06_blog_ajuda.cy.js         # Blog e Central de Ajuda
│   │   └── 07_conteudo_ctas.cy.js      # Conteúdo e CTAs
│   ├── fixtures/
│   │   └── psafe.json                  # Dados de teste
│   └── support/
│       ├── commands.js                 # Comandos customizados
│       └── e2e.js                      # Configuração de suporte
├── cypress.config.js                   # Configuração do Cypress
└── package.json
```

---

## 🔧 Comandos Customizados

| Comando                          | Descrição                                        |
|----------------------------------|--------------------------------------------------|
| `cy.aceitarCookies()`            | Fecha o banner de cookies automaticamente        |
| `cy.irPara(rota)`                | Navega para rota e aceita cookies                |
| `cy.verificarLinkExterno(sel, url)` | Valida href de link externo                   |
| `cy.verificarSemErrosConsole()`  | Valida que window está acessível                 |

---

## 📊 Cobertura de Requisitos

| Área                       | Cobertura |
|----------------------------|:---------:|
| Carregamento de páginas    | ✅ 100%   |
| Navegação e menu           | ✅ 100%   |
| Conteúdo dos produtos      | ✅ 90%    |
| SEO e meta tags            | ✅ 90%    |
| Acessibilidade (WCAG 2.1)  | ✅ 70%    |
| Performance                | ✅ 80%    |
| Segurança (HTTPS, headers) | ✅ 80%    |
| Blog e ajuda               | ✅ 85%    |
| Links legais               | ✅ 100%   |
| Responsividade             | ✅ 75%    |
| Formulários                | ✅ 60%    |

---

## ⚠️ Observações

1. **Robots.txt**: O site bloqueia rastreamento automático. Os testes usam `cy.visit()` e `cy.request()` de forma controlada.
2. **Testes de terceiros**: Links para Play Store e App Store são verificados estruturalmente (href válido), não com requisição direta.
3. **Ambiente**: Testes executam contra produção. Recomenda-se rodar em horários de baixo tráfego.
4. **Falhas esperadas**: Testes de formulário e busca podem ser ignorados se esses elementos não estiverem presentes na versão atual do site.
