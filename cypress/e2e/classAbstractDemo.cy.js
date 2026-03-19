/// <reference types="cypress" />

import ExamplePages from '../pages/ExamplePages'

describe('Cypress E2E Testing using class abstract', () => {

    beforeEach(() => {
        // cy.visit('https://example.com')
        const examplePages = new ExamplePages()
        examplePages.openExamplePage()
    })

    it('assert url', () => {
        // cy.url().should('contain', 'example.com')
        const examplePages = new ExamplePages()
        examplePages.assertUrl()
    })

    it('assert title', () => {
        // cy.title().should('contain', 'Example Domain')
        const examplePages = new ExamplePages()
        examplePages.assertTitle()
    })



})