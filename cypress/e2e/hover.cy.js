/// <reference types="cypress"/>

describe('Hover Test', () => {

  it('Lets test hover workaround', () => {

    // visit the page
    // cy.viewport('macbook-15')
    cy.viewport(800, 600)
    cy.visit('https://practice-automation.com/hover/')

    //perform hover action
    cy.get("#mouse_over").trigger('mouseover')

    // assert the hover text
    cy.get("#mouse_over").should('contain', 'You did it!')

  })
})