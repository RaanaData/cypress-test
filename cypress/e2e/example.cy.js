describe('example tests', () => {
    beforeEach(() => {
        cy.visit('/examples')
    }) 

    it('multi-page testing', () => {
        cy.getDataTest('nav-1').click()
        cy.location("pathname").should("equal", "/")

        cy.getDataTest('nav-2').click()
        cy.location("pathname").should("equal", "/overview")

        cy.getDataTest('nav-3').click()
        cy.location("pathname").should("equal", "/fundamentals")

        cy.getDataTest('nav-3').click()
        cy.location("pathname").should("equal", "/examples")
    })

    it('intercepts', () => {
        cy.intercept("POST", "http://localhost:3000/examples", {
            body: {
                message: 'Successfully interception request',
                fixture: 'examples.json'
            }
        })
        cy.getDataTest("post-button").click()
    })


    it.only('intercepts get', () => {
        cy.contains(/Add some grudges/i)

        cy.getDataTest('ul-data').within(() => {
            cy.get('li').should('have.length', 0)
        })

        cy.getDataTest('add-input').within(() => {
            cy.get('input').type('test')
        })

        cy.getDataTest('add-button').click()

         cy.getDataTest('ul-data').within(() => {
             cy.get('li').should('have.length', 1)
             cy.get('li').its(0).should('contains.text', 'test')
         })
        
          cy.getDataTest('ul-data').within(() => {
            cy.get('li').should('have.length', 1)
            cy.get('button').click()
            cy.get('li').should('have.length', 0)  
        })



    })





})