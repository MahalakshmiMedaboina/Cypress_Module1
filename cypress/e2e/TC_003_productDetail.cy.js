/// <reference types="cypress" />

describe('TC_003_Product Detail', () => {
  it('Should verify the product details displayed correctly', () => {
    cy.visit('https://demoblaze.com/')

    // Click on a product to view its details
    cy.get('.hrefch').contains('Samsung galaxy s6').click()

    // Assert that the product detail page is displayed
    cy.get('.product-deatil').should('be.visible')

    // Assert that the product name is correct
    cy.get('h2.name').should('contain', 'Samsung galaxy s6')

    // Assert that the product price is correct
    cy.get('h3.price-container').should('contain', '$360')

    // click on the add to cart button
    cy.get('.btn-lg').contains('Add to cart').click()
  })
})