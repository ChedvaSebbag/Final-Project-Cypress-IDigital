class RegistrationFormPage {

    firstNameInput = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl08']";
    lastNameInput  = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl11']";
    idInput        = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl13']";
    phoneInput     = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl16']";
    emailInput     = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl18']";

    cityInput      = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl22']";
    streetInput    = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl24']";
    houseNumberInput = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl26']";

    emailConnectionInput = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl47']";
    passwordInput        = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl50']";
    confirmPasswordInput = "input[name='ctl00$ctl00$ctlPageContentPlaceHolder$SVSrvPrezZoneHolder0$ctl00$ctl52']";

    updatesCheckbox         = "label[for='ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl00_ctl42']";
    idAuthorizationCheckbox = "label[for='ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl00_ctl29']";
    invoiceConsentCheckbox  = "label[for='ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl00_ctl30']";

    submitButton = "#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl00_cmdSave";
    // --------------------------
    // Helper to avoid typing empty
    // --------------------------

    safeType(selector, v) {
        if (!v || !v.trim()) return;   // ← דילוג על שדה ריק
        cy.get(selector).clear().type(v);
    }

    // --------------------------
    // Typing fields
    // --------------------------

    typeFirstName(v) { this.safeType(this.firstNameInput, v); }
    typeLastName(v)  { this.safeType(this.lastNameInput, v); }
    typeId(v)        { this.safeType(this.idInput, v); }
    typePhone(v)     { this.safeType(this.phoneInput, v); }
    typeEmail(v)     { this.safeType(this.emailInput, v); }

    typeCity(v)         { this.safeType(this.cityInput, v); }
    typeStreet(v)       { this.safeType(this.streetInput, v); }
    typeHouseNumber(v)  { this.safeType(this.houseNumberInput, v); }

    typeLoginEmail(v)   { this.safeType(this.emailConnectionInput, v); }
    typePassword(v)     { this.safeType(this.passwordInput, v); }
    typeConfirmPassword(v){ this.safeType(this.confirmPasswordInput, v); }

    // --------------------------
    // Checkboxes
    // --------------------------

    checkUpdates()         { cy.get(this.updatesCheckbox).click({ force: true }); }
    checkIdAuthorization() { cy.get(this.idAuthorizationCheckbox).click({ force: true }); }
    checkInvoiceConsent()  { cy.get(this.invoiceConsentCheckbox).click({ force: true }); }

    checkAllRequiredCheckboxes() {
        this.checkUpdates();
        this.checkIdAuthorization();
        this.checkInvoiceConsent();
    }

    // --------------------------
    // Flow
    // --------------------------

    fillFullRegistrationFlow(first, last, id, phone, email,
                             city, street, house, loginEmail, password) {

        this.typeFirstName(first);
        this.typeLastName(last);
        this.typeId(id);
        this.typePhone(phone);
        this.typeEmail(email);

        this.typeCity(city);
        this.typeStreet(street);
        this.typeHouseNumber(house);

        this.typeLoginEmail(loginEmail);
        this.typePassword(password);
        this.typeConfirmPassword(password);

        this.checkAllRequiredCheckboxes();
    }

    // --------------------------
    // Submit button
    // --------------------------

    submitForm() {
        cy.get(this.submitButton).click({ force: true });
    }
}

export const registrationFormPage = new RegistrationFormPage();