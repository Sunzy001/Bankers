import { should } from "chai"

class regPage {

  addCustomerBtn = "button[ng-class=btnClass1]"
  fNameField = "input[ng-model='fName']"
  lNameField = "input[ng-model='lName']"
  pCodeField = "input[ng-model='postCd']"
  createBtn = "button[type='submit']"
  listCustomerBtn = "button[ng-class='btnClass3']"
  openAccountBtn = "button[ng-class='btnClass2']"
  cusNameField = "[name='userSelect']"
  currField = "[id=currency]"
  currency = "Pound"
  processBtn = "button[type=submit]"
  searchCusField = "input[ng-model=searchCustomer]"
  fName = "Sunzy"
  lName = "Sunday"
  accountNum = "101010101010"
  pCode = "100651"
  deleteBtn = "[ng-click='deleteCust(cust)']"
  searchResult = "[class='ng-binding']"


  addCustomer() {
    cy.get(this.addCustomerBtn).click()
    cy.get(this.fNameField).type(this.fName)
    cy.get(this.lNameField).type(this.lName)
    cy.get(this.pCodeField).type(this.pCode)
    cy.get(this.createBtn).click()
  }
  searchCustomer() {
    cy.get(this.listCustomerBtn).click()
    cy.get(this.searchCusField).type(this.fName)
    cy.get(this.searchResult).should('contain', this.fName)


  }
  openAccount() {
    cy.get(this.openAccountBtn).click()
    cy.get(this.cusNameField).select('Sunzy' + ' ' + 'Sunday')
    cy.get(this.currField).select(this.currency)
    cy.get(this.processBtn).click()
  }
  verifyAcccNum() {
    cy.get(this.listCustomerBtn).should('exist').click()
    cy.get('[class="ng-binding ng-scope"]').should('contain', 1016)
  }
  deleteAccount(){
    cy.get(this.listCustomerBtn).should('exist').click()
    cy.get(this.searchCusField).should('exist').type(this.fName)
    cy.get(this.deleteBtn).click()
  }


}

export default regPage
