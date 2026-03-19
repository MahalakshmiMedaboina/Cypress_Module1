/// <reference types="cypress" />

describe('Cypress Files', () => {
  it('read /write into json file', () => {

    // write data into json file
    cy.writeFile('test-data/data.json',{name:'Maha', age: 24})

    // read data from json file and assert
    cy.readFile('test-data/data.json').then((user) => {
      expect(user.name).to.equal('Maha')
      expect(user.age).to.equal(24)
    })
  })

  it('write and read into text file', () => {
  // create a text file and write data into it
    cy.writeFile('test-data/plain-text.txt', 'Hi Maha, you are doing great with Cypress!')

  // read the text file and assert
    cy.readFile('test-data/plain-text.txt').then((text) => {
      expect(text).to.equal('Hi Maha, you are doing great with Cypress!') 
    })

  })

})