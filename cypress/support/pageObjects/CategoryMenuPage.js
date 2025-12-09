class CategoryMenuPage {

    // הלינקים (המקבילים ל־By.cssSelector)
    iphoneCategoryLink = "#ctlHeaderPlaceHolder_Header_MainMenuNew_ctlMainMenu_SecondLevelMenuRepeater_0_ThirdLevelMenuRepeater_0_ThirdLevelHyperLink_0";
    ipadCategoryLink   = "#ctlHeaderPlaceHolder_Header_MainMenuNew_ctlMainMenu_SecondLevelMenuRepeater_0_ThirdLevelMenuRepeater_0_ThirdLevelHyperLink_2";
    watchCategoryLink  = "#ctlHeaderPlaceHolder_Header_MainMenuNew_ctlMainMenu_SecondLevelMenuRepeater_0_ThirdLevelMenuRepeater_0_ThirdLevelHyperLink_3";

    clickIphoneCategory() {
        cy.get(this.iphoneCategoryLink).click({ force: true });
    }

    clickIpadCategory() {
        cy.get(this.ipadCategoryLink).click({ force: true });
    }

    clickWatchCategory() {
        cy.get(this.watchCategoryLink).click({ force: true });
    }
}

export const categoryMenuPage = new CategoryMenuPage();