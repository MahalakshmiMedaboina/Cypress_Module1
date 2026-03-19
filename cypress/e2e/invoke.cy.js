/// <reference types="cypress" />

describe('Execute JS code inside cypress', () => {
  it('Invoke calculation of numbers', () => {
    const funct = (a,b) => {
      return a + b      
    }
    cy.wrap({sum: funct}).invoke('sum', 2, 5).should('be.greaterThan', 5).and('be.lessThan', 10)
  })
})