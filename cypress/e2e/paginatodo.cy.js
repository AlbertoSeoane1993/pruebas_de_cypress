describe('Pruebas de la pagina TODO', () => {
  it('Prueba 1. Comprobar que se pueden crear tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/#/tps://example.cypress.io')
    cy.get('[data-testid="text-input"]').type("Sacar al perro{enter}")
  })

  it('Prueba 2. Comprobar que se pueden marcar tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/#/tps://example.cypress.io')
    cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
  })

  it('Prueba 3. Comprobar que se pueden desmarcar tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/#/tps://example.cypress.io')
    cy.get('[data-testid="text-input"]').type("Saludar al vecino{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="todo-item-toggle"]').click()
  })

  it('Prueba 4. Comprobar que se pueden editar tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/#/tps://example.cypress.io')
    cy.get('[data-testid="text-input"]').type("Enviar mensaje a mi abuelo{enter}")
    cy.get('[data-testid="todo-item-label"]').dblclick()
    cy.get('[data-testid="text-input"]').last().clear().type("NO enviar mensaje a mi abuelo")
  })

  it('Prueba 5. Comprobar que se pueden eliminar tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/#/tps://example.cypress.io')
    cy.get('[data-testid="text-input"]').type("Poner despertador{enter}")
  })

  it('Prueba 6. Comprobar que se pueden filtrar tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/#/tps://example.cypress.io')
    cy.get('[data-testid="text-input"]').type("Hola{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="text-input"]').type("Adios{enter}")
    cy.get(':nth-child(2) > .view > [data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="text-input"]').type("Ahora{enter}")
    cy.get('[data-testid="footer-navigation"] > :nth-child(3) > a').click()
    cy.get('[data-testid="footer-navigation"] > :nth-child(2) > a').click()
    cy.get('[data-testid="footer-navigation"] > :nth-child(1) > a').click()
  })

})
