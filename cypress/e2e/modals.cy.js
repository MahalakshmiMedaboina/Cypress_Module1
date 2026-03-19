///<reference types="cypress"/>

describe('Cypress Modals', () => {
  it('Open and assert Modal', () => {
    cy.visit('https://practice-automation.com/modals/')

    // load page
    cy.log('Page loaded successfully')
    cy.get('h1').should('contain', 'Modals')

    // find and click the button to open modal
    cy.get('#simpleModal').click()
    cy.contains('Simple Modal').should('be.visible')
    cy.get('p').contains('Hi, I’m a simple modal.').should('be.visible')

    // close the modal
    cy.get('.pum-close.popmake-close').filter(':visible').click()

    
  })
})