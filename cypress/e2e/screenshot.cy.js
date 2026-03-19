/// <reference types="cypress"/>

describe('Cypress Screenshot', () => {
  it('full page screenshot', () => {
    cy.visit('https://example.com')
    cy.screenshot({overwrite: true})
  })

  it('single element screenshot', () => {
    cy.visit('https://example.com')
    cy.get('h1').screenshot({overwrite: true})
    cy.get('p').contains('This domain is for use in documentation examples without needing permission. Avoid use in operations.').screenshot({overwrite: true})
  })

  it('Assert no of elements', () =>{
    cy.visit('https://example.com')
    cy.get('h1').should('have.length', 1) 
  })
})