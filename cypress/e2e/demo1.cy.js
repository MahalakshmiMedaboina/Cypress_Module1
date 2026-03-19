/// <reference types="cypress" />

describe('cypress E2E testing demo',() => {
  it('Assert Url', () => {
    cy.visit('https://example.com')
    cy.url().should('include', 'example.com')
  })
})