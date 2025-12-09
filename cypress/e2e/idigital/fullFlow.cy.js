/// <reference types="cypress" />

import { homePage } from "../../support/pageObjects/HomePage";
import { registrationChoicePage } from "../../support/pageObjects/RegistrationChoicePage";
import { registrationFormPage } from "../../support/pageObjects/RegistrationFormPage";
import { categoryMenuPage } from "../../support/pageObjects/CategoryMenuPage";
import { categoryPage } from "../../support/pageObjects/CategoryPage";
import { productPage } from "../../support/pageObjects/ProductPage";
import { shoppingCartPage } from "../../support/pageObjects/ShoppingCartPage";

describe("Full Flow – Registration + Screenshot + Shopping Cart", () => {

    function waitForStablePrice(selector, attempts = 6, lastValue = null) {
    return cy.get(selector)
        .invoke("text")
        .then(text => {
            const current = Number(text.replace(/[^0-9]/g, ""));
            cy.log(`🔎 בדיקת מחיר: current=${current}, last=${lastValue}`);

            // 🔥 אם יציב — מחזירים ב־cy.wrap כדי לא להחזיר ערך סינכרוני!
            if (current === lastValue && lastValue !== null) {
                cy.log("✅ המחיר התייצב:", current);
                return cy.wrap(current);
            }

            if (attempts <= 0) {
                throw new Error("❌ המחיר לא התייצב!");
            }

            cy.wait(500);

            // 🔥 תמיד מחזירים פעולה של Cypress — לעולם לא ערך רגיל!
            return waitForStablePrice(selector, attempts - 1, current);
        });
}

    function generateEmail() {
        return `user${Date.now()}@example.com`;
    }


    function runBadSet(first, last, id, phone, email, city, street, house, loginEmail, password) {

        registrationFormPage.fillFullRegistrationFlow(
            first, last, id, phone, email,
            city, street, house, loginEmail, password
        );

        registrationFormPage.submitForm();
        cy.wait(1000);
        cy.log(`🔴 נשלח סט שגוי: ${first}, ${last}, ...`);
    }

    it("Full Flow Test", () => {
        cy.viewport(1920, 1080);
        // =====================================================
        // 1. 🔴 בדיקות הרשמה שגויה
        // =====================================================

        cy.visit("https://www.idigital.co.il"); 

        homePage.clickRegister();
        registrationChoicePage.clickRegister();

        runBadSet("", "", "", "", "", "", "", "", "", "");
        runBadSet("A", "B", "12", "05", "a", "J", "S", "1", "m", "12");
        runBadSet("Ch@dva", "Se#bag", "12$45", "@@@", "chedva@exa@mple",
                  "Jeru$alem", "Uzi#el", "7@", "lo@gin", "P@ss!");
        runBadSet(" Chedva", "Sebbag ", " 12345 ", " 050 ", " chedva@ ",
                  " Jeru ", " Uziel ", " 73 ", " log@in ", " 123 ");
        runBadSet("99999", "88888", "77777", "abcd1234", "not-an-email",
                  "%%%%", "####", "???", "!!!!", "000");



        // // =====================================================
        // // 2. 🟢 הרשמה תקינה
        // // =====================================================

        registrationFormPage.fillFullRegistrationFlow(
            "Chedva",
            "Sebbag",
            "327883591",
            "0501234567",
            generateEmail(),
            "Jerusalem",
            "Mintz",
            "73",
            generateEmail(),
            "Qwer!234"
        );
registrationFormPage.checkAllRequiredCheckboxes();
        registrationFormPage.submitForm();
        cy.log("🟢 רישום תקין — עבר");

        // =====================================================
        // 3. 🟣 צילום מסך + שינוי תוכן
        // =====================================================

        cy.screenshot("before_stores_page");
        cy.wait(1000);

        homePage.clickStores();
        cy.wait(2000);

        cy.screenshot("after_stores_page");

        cy.url().should("include", "/stores");

        cy.log("🟢 צילום מסך — עבר");

        // =====================================================
        // 4. 🛒 הוספת מוצרים לסל
        // =====================================================

        // iPhone
        homePage.clickOnlineStore();
        categoryMenuPage.clickIphoneCategory();
        categoryPage.openProductByName("iPhone 17 Pro Max");
        productPage.configureIphone17ProMax2TbCosmicOrangeAndAddToCart();
        productPage.closeUpsellModal();

        // iPad
        homePage.clickOnlineStore();
        categoryMenuPage.clickIpadCategory();
        categoryPage.openProductByName("iPad A16");
        productPage.configureIpad512GbPinkCellularAndAddToCart();
        productPage.closeUpsellModal();

        // Apple Watch
        homePage.clickOnlineStore();
        categoryMenuPage.clickWatchCategory();
        categoryPage.openProductByName("Apple Watch 11 Cellular");
        productPage.configureWatch42mmRoseGoldGpsCellularAndAddToCart();
        productPage.closeUpsellModal();

        // +1 כמות
        productPage.increaseQuantityByOne();

        cy.log("🟢 מוצרים הוספו — עבר");

        // =====================================================
// 5. 📊 בדיקת סכום העגלה (ללא Excel – הכל פנימי)
// =====================================================
shoppingCartPage.getCartData().then(items => {

    let manualSum = 0;

    const excelRows = items.map(item => {
        const total = item.total;
        manualSum += total;

        return {
            product: item.name,
            unit_price: item.price,
            quantity: item.quantity,
            total: total
        };
    });

    cy.log("🟦 manualSum:", manualSum);

    waitForStablePrice(".shopping-cart-payments-payment-total")
        .then(siteTotal => {

            cy.log("🟥 siteTotal:", siteTotal);

            excelRows.push(
                {},
                { product: "Manual Sum", total: manualSum },
                { product: "Site Total", total: siteTotal }
            );

            // יצירת אקסל
            cy.task("createExcel", excelRows).then(path => {
                cy.log("📄 קובץ אקסל נוצר בהצלחה:", path);
            });

            expect(siteTotal).to.eq(manualSum);

            cy.log("🟢 סכום העגלה תואם — עבר");
        });
});



    });
}); 