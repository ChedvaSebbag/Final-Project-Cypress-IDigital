class ProductPage {

    // -------------------- LOCATORS --------------------

    // iPhone 17 Pro Max 2TB
    storage2TbOptionPhone =
        "#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl01_ctl00_grdByGroups .group-section-ST .group-items-container .group-item[__key0='[\"2000\"]']";

    cosmicOrangeOptionPhone =
        '#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl01_ctl00_grdByGroups \
.group-section-CL.group-index-1 \
.group-item[__color=\'Cosmic Orange\'] \
.color_bg_container.color[__color=\'Cosmic Orange\']';

addToCartButton = '.bottom_product_info input[type="submit"][value="הוסף לסל"]';

// iPad A16
   storage512GbOptionIpad ='#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl00_ctl00_grdByGroups .group-section-ST .group-items-container .group-item:nth-of-type(3)';

  pinkColorOptionIpad =
  '#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl00_ctl00_grdByGroups .group-section-CL .color_bg[style*="background-color:#f27588"]';

// gpsCellularConnectionOptionWatch =
//   'label.group-item[__key0=\'["42"]\'][__key1=\'["Rose_Gold_alum_Light_BlushSB_M_L"]\'][__key2=\'["GPS + Cellular"]\']';
//    
cellularConnectionOptionIpad =
  'label.group-item[__key2*="Cellular"]:not(.disabled)';

// Upsell modal close button
   closeModalButton =
'#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl01_ctlShoppingCart_ctlShoppingCartCore_ctl03  .nd-shopping-cart-upsellers .modal.fade.in .modal-dialog .modal-content.site-modal-dialog button.site-modal-dialog-close .nd-shopping-cart-upsellers .modal.fade.in .modal-dialog .modal-content.site-modal-dialog button.site-modal-dialog-close';

    // Watch 11 Cellular
  size42mmOptionWatch =
  '#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl01_ctl00_grdByGroups \
   .group-section-ST .group-items-container .group-item[__key0=\'["42"]\']';

   roseGoldColorOptionWatch =
  '.group-section-CL .group-item .color_bg[style*="background-color:#ebe1df"]';

gpsCellularConnectionOptionWatch =
  "#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl01_ctl00_grdByGroups > div.group-collection_content > section.group-section.group-section-CN.group-index-3 > div > label:nth-child(6)";
   quantityUpButtonWatch =
        "#ctlPageContentPlaceHolder_SVSrvPrezZoneHolder0_ctl01_ctlShoppingCart_ctlShoppingCartCore_ctl04_2_ctlQuantityUp_2";


    // -------------------- METHODS --------------------

    // iPhone
    selectStorage2TB() {
        cy.get(this.storage2TbOptionPhone).click({ force: true });
    }

    selectCosmicOrange() {
        cy.get(this.cosmicOrangeOptionPhone).click({ force: true });
    }

    configureIphone17ProMax2TbCosmicOrangeAndAddToCart() {
        this.selectStorage2TB();
        this.selectCosmicOrange();
        this.addToCart();
    }


    // iPad
    selectStorage512GBIpad() {
        cy.get(this.storage512GbOptionIpad).click({ force: true });
    }

    selectPinkColorIpad() {
        cy.get(this.pinkColorOptionIpad).click({ force: true });
    }

  selectCellularConnectionIpad() {
  cy.contains('label.group-item', 'Cellular')
    .scrollIntoView()
    .click({ force: true });
}

    configureIpad512GbPinkCellularAndAddToCart() {
        this.selectStorage512GBIpad();
        this.selectPinkColorIpad();
        this.selectCellularConnectionIpad();
        this.addToCart();
    }


    // Watch
   selectSize42mmWatch() {
    cy.get(this.size42mmOptionWatch, { timeout: 8000 })
      .should('exist')
      .click({ force: true });
}

    selectRoseGoldColorWatch() {
  cy.get(this.roseGoldColorOptionWatch)
    .scrollIntoView()
    .click({ force: true });
}
   selectGpsCellularConnectionWatch() {
  cy.wait(400); // שייתן לדום זמן לבנות את האופציות החדשות

  cy.get(this.gpsCellularConnectionOptionWatch, { timeout: 8000 })
    .should('exist')
    .scrollIntoView()
    .click({ force: true });
}
    configureWatch42mmRoseGoldGpsCellularAndAddToCart() {
        this.selectSize42mmWatch();
        this.selectRoseGoldColorWatch();
        this.selectGpsCellularConnectionWatch();
        this.addToCart();
    }


    // -------------------- ADD TO CART --------------------

    // addToCart() {
    //     cy.get(this.addToCartButton).then(btns => {
    //         console.log("🔍 FOUND BUTTONS:", btns.length);
    //         btns.each((i, b) => console.log(`Button ${i}:`, b));
    //     });
    // }
addToCart() {
    cy.get(this.addToCartButton, { timeout: 8000 })
      .should('be.visible')
      .click({ force: true });
}


    // -------------------- CLOSE UPSELL MODAL --------------------

    closeUpsellModal() {
    cy.get('body').then($body => {
        const modalBtn = $body.find(this.closeModalButton);

        if (modalBtn.length) {
            cy.log("🟡 Modal found — closing now");
            cy.wrap(modalBtn).click({ force: true });
        } else {
            cy.log("⚪ No upsell modal — continue");
        }
    });
}


    // -------------------- QUANTITY --------------------

    increaseQuantityByOne() {
        cy.get(this.quantityUpButtonWatch).click({ force: true });
    }
}

export const productPage = new ProductPage();