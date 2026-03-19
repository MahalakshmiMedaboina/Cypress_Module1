/// <reference types="cypress" />

describe('TC_001_smokeTest', () => {
  it('Should load home page', () => {
    // Visit the home page
    cy.visit('https://demoblaze.com/')

  
    // Assert navbar is visible
    cy.get('#navbarExample').should('be.visible')
    cy.get('#nava').should('be.visible')

    // Assert categories are visible
    cy.get('#cat').should('be.visible')

    //Assert footer is visible
    cy.get('#footc').should('be.visible')
  })
})