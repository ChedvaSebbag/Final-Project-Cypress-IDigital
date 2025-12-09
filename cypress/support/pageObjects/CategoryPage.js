class CategoryPage {

    /**
     * פתיחת מוצר לפי שם המוצר (לדוגמה: "iPhone 17 Pro Max" או "iPad A16").
     * השתמשנו ב-XPath כמו בסלניום כי זו הדרך הקלה לאתר את ה-span המכיל את המוצר.
     */
    openProductByName(productName) {

        const xpathExpression =
            `//span[contains(@class, 'grey_btn') and contains(@class, 'link_arrow') and contains(., '${productName}')]`;

        // לחיצה על האלמנט באמצעות XPath
        cy.xpath(xpathExpression)
            .should('exist')     // כמו NoSuchElementException
            .click({ force: true });
    }
}

export const categoryPage = new CategoryPage();