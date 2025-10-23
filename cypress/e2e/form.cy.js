describe('forms tests', () => {
    beforeEach(() => {
        cy.visit('/forms')
        cy.getDataTest('subscribe-input').find('input').as('subInput')
    })

    it('test subscribe form', () => {
        cy.getDataTest('form-header').should('contain.text', 'Testing Forms')
        cy.get('@subInput').type('test@test.com')
        cy.contains(/Successfully subbed:/i).should('not.exist')
        cy.getDataTest('subscribe-button').click()
        cy.contains(/Successfully subbed:/i).should('exist')
        cy.wait(3000)
        cy.contains(/Successfully subbed:/i).should('not.exist')
        cy.get('@subInput').type('test@test.')
        cy.getDataTest('subscribe-button').click()
        cy.contains(/Invalid email:/i).should('exist')
    })
})