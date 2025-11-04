describe('Проверка авторизации', function () {

   it('Позитивный кейс авторизации', function () {
        cy.visit('https://login.qa.studio/'); // зайти на сайт
        cy.get('#mail').type('german@dolnikov.ru') // ввести правильный Логин
        cy.get('#pass').type('qa_one_love1') // ввести правильный Пароль
        cy.get('#loginButton').click(); // нажать на кнопку Войти
        cy.get('#message').should('be.visible').contains('Авторизация прошла успешно'); // Проверка успешной авторизации по тексту
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');   // Проверка успешной авторизации по "крестику"
    })

    it('Проверка логики восстановления пароля', function () {
        cy.visit('https://login.qa.studio/'); // зайти на сайт
        cy.get('#forgotEmailButton').should('be.visible').click(); // нажать на "Забыли пароль?"
        cy.get('#mailForgot').should('be.visible').type('german@dolnikov.ru') // вводим почту для восстановления
        cy.get('#restoreEmailButton').click(); // нажать на кнопку "Отправить код"
        cy.get('#message').should('be.visible').contains('Успешно отправили пароль на e-mail'); // Проверка что пароль отправлен
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');   // Проверка успешной авторизации по "крестику"
    })

    it('Неверный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зайти на сайт
        cy.get('#mail').type('german@dolnikov.ru') // ввести правильный Логин
        cy.get('#pass').type('qa_one_love2') // ввести НЕправильный Пароль
        cy.get('#loginButton').click(); // нажать на кнопку Войти
        cy.get('#message').should('be.visible').contains('Такого логина или пароля нет'); // Проверка правильного отображения
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');   // Проверка успешной авторизации по "крестику"
    })

    it('Неверный логин', function () {
        cy.visit('https://login.qa.studio/'); // зайти на сайт
        cy.get('#mail').type('germaan@dolnikov.ru') // ввести НЕправильный Логин
        cy.get('#pass').type('qa_one_love1') // ввести правильный Пароль
        cy.get('#loginButton').click(); // нажать на кнопку Войти
        cy.get('#message').should('be.visible').contains('Такого логина или пароля нет'); // Проверка правильного отображения
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');   // Проверка успешной авторизации по "крестику"
    })

    it('Логин без "@"', function () {
        cy.visit('https://login.qa.studio/'); // зайти на сайт
        cy.get('#mail').type('germandolnikov.ru') // ввести Логин без "@"
        cy.get('#pass').type('qa_one_love1') // ввести правильный Пароль
        cy.get('#loginButton').click(); // нажать на кнопку Войти
        cy.get('#message').should('be.visible').contains('Нужно исправить проблему валидации'); // Проверка правильного отображения
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');   // Проверка успешной авторизации по "крестику"
    })

    it('Приведение к строчным буквам в логине', function () {
        cy.visit('https://login.qa.studio/'); // зайти на сайт
        cy.get('#mail').type('GerMan@Dolnikovм.ru') // ввести Логин
        cy.get('#pass').type('qa_one_love1') // ввести правильный Пароль
        cy.get('#loginButton').click(); // нажать на кнопку Войти
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');   // Проверка успешной авторизации по "крестику"
        cy.get('#message').should('be.visible').contains('Авторизация прошла успешно'); // Проверка успешной авторизации по тексту

    })

})

// запуск через теринал: npx cypress run --spec cypress/e2e/poke.cy.js --browser chrome
