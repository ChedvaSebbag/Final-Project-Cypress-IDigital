class RegistrationChoicePage {

    registerBtn = "#ctlPageContentPlaceHolder_MainZoneContent .button";

    clickRegister() {
        cy.get(this.registerBtn).click({ force: true });
    }
}

export const registrationChoicePage = new RegistrationChoicePage();