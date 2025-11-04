describe('Покупка нового автара', function () {

   it('Сквозное тестирование на покупку аватара тренера', function () {
        cy.visit('https://pokemonbattle.ru/'); // зайти на сайт
        cy.get('#k_email').type('USER_LOGIN') // ввести правильный Логин
        cy.get('#k_password').type('USER_PASSWORD') // ввести правильный Пароль
        cy.wait(2500)
        cy.get('.MuiButton-root').click(); // нажать на кнопку Войти
        cy.wait(2500)
        cy.get('.header_card_trainer').click(); // нажать на кнопку с аватаром
        cy.wait(2500)
        cy.get('[data-qa="shop"]').click(); // нажать на кнопку "смена аватара"
        cy.wait(2500)
        cy.get('.pokemon__title').should('be.visible').contains('Магазин'); // Проверка, что перешли в магазин
        cy.get('.available > button').first().click();   // кликаем Купить у первого доступного аватара
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4620869113632996') // ввести номер карты
        cy.get(':nth-child(1) > .style_1_base_input').type('1226') // ввести срок действия карты
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125') // ввести номер cvv
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('Vladelec Karty') // ввести владельца карты
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // кликаем Оплатить
        cy.get('.style_1_base_input').type('56456') // ввести код из смс
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // кликаем Оплатить
        cy.get('.payment_form_card_form').should('be.visible'); // проверка видимости надписи успешной покупки
        cy.get('.payment_form_card_form').contains('Покупка прошла успешно'); // проверка успешной покупки
    })
})

// запуск через теринал: npx cypress run --spec cypress/e2e/poke.cy.js --browser chrome
