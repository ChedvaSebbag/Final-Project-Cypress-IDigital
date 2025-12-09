class ShoppingCartPage {

    cartItems = "tr.shopping-cart-details-grid-row";
    productName = ".shopping-cart-item-title h2 a";
    productQuantity = "input.shopping-cart-item-quantity";
    unitPrice = "td.shopping-cart-item-price-1";
    totalPrice = ".shopping-cart-payments-payment-total";

    // ---------------------------------------------------
    //              Extract Cart Data  (perfect!)
    // ---------------------------------------------------
    getCartData() {
        return cy.get(this.cartItems).then($rows => {

            const items = [];

            $rows.each((i, row) => {
                const $row = Cypress.$(row);

                // שם המוצר
                const name = $row.find(this.productName).text().trim();

                // כמות
                const qty = Number($row.find(this.productQuantity).val());

                // מחיר ליחידה → הסרת תווים לא מספריים
                const priceText = $row.find(this.unitPrice).text().trim();
                const price = Number(priceText.replace(/[^0-9]/g, ""));

                // total מחושב (ולא מהאתר כי הוא לא אמין)
                const total = qty * price;

                items.push({
                    name,
                    quantity: qty,
                    price,
                    total
                });
            });

            return cy.wrap(items);
        });
    }

    // ---------------------------------------------------
    //               Get Cart Total From Site
    // ---------------------------------------------------
    getTotalPrice() {
        return cy.get(this.totalPrice)
            .should("be.visible")
            .invoke("text")
            .then(text => Number(text.replace(/[^0-9]/g, "")));
    }
}

export const shoppingCartPage = new ShoppingCartPage();