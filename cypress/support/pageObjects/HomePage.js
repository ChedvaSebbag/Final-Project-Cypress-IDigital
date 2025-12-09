class HomePage {

    // כפתור "התחברות / הרשמה"
    registerButton = "#ctlHeaderPlaceHolder_Header_ctlUserLogout_ctlLogIn";

    // כפתור "חנות אונליין"
    onlineStoreButton = "#ctlHeaderPlaceHolder_Header_MainMenuNew_ctlMainMenu_FirstLevelHyperLink_0";

    // כפתור "חנויות"
    storesLink = "#ctlHeaderPlaceHolder_Header_MainMenuNew_ctlMainMenu_FirstLevelHyperLink_7";


    clickRegister() {
        cy.get(this.registerButton).click({ force: true });
    }

    clickOnlineStore() {
        cy.get(this.onlineStoreButton).click({ force: true });
    }

    clickStores() {
        cy.get(this.storesLink).click({ force: true });
    }
}

export const homePage = new HomePage();