import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";
import regPage from "../../Pages/Reg.Page";
const Reg= new regPage
Given(/^I am on the home page$/, () => {
    cy.visit('/')
	
});

When(/^I click on Bank Manager login$/, () => {
	cy.get('[ng-click="manager()"]').click()
});

When(/^I Add customer$/, () => {
    Reg.addCustomer()
	
    cy.on('window:alert', (alertText) => {
        expect(['Customer added successfully with customer id :6', 'Account created successfully with account Number :1016']).to.contains(alertText)
    })
});

Then(/^I should see customer created successful$/, () => {
	
});


