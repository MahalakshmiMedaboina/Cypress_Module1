/// <reference types="cypress" />

describe('Cypress E2E Testing demo', () => {
  beforeEach(() => {
    cy.visit('https://example.com')
  })

  afterEach(()=> {
    cy.log('After each test completed')
  })

  it('Assert url', () => {
    cy.url().should('contain', 'example.com')
    
  })

  it('Check title',()=>{
    cy.title().should('contain','Example Domain')
  })

  it.only('Assert element',{retries: 2}, () =>{
    // cy.get('h1').should('not.be.visible')
    cy.get('h1').should('be.visible')
    cy.get('p').should('be.visible')
    cy.wait(2000)
    cy.title().should('not.contain', 'Google')

  })

  it.skip('Reload and log', () => {
    cy.log('Page loaded successfully')
    cy.reload()
    cy.log('Page reloaded successfully')
  })

})