// ***********************************************************
// Support file — carregado antes de cada spec
// ***********************************************************

import './commands';

// Suprime erros de ResizeObserver (comuns em sites com animações)
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('ResizeObserver loop') ||
    err.message.includes('Script error') ||
    err.message.includes('Non-Error promise rejection')
  ) {
    return false;
  }
});
