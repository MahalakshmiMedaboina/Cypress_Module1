/// <reference types="cypress" />

describe('file upload in Cypress', () => {
  it('lets upload a json file', () => {
    cy.visit('https://the-internet.herokuapp.com/upload')
    cy.get('#file-upload').selectFile('cypress/fixtures/example.json')
    cy.get('#file-submit').click()
  })
})