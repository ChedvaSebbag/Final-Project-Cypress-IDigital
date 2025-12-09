import { defineConfig } from "cypress";
import xlsx from "xlsx";
import fs from "fs";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      
      // --- EXISTING TASK (parseXlsx) ---
      on("task", {
        parseXlsx({ filePath }) {
          const wb = xlsx.readFile(filePath);
          const ws = wb.Sheets[wb.SheetNames[0]];
          return xlsx.utils.sheet_to_json(ws, { header: 1 });
        },

        // --- NEW TASK (createExcel) ---
        createExcel(data) {
          const wb = xlsx.utils.book_new();
          const ws = xlsx.utils.json_to_sheet(data);

          xlsx.utils.book_append_sheet(wb, ws, "Cart");

          const outputPath = "cypress/results/cart_output.xlsx";

          if (!fs.existsSync("cypress/results")) {
            fs.mkdirSync("cypress/results");
          }

          xlsx.writeFile(wb, outputPath);

          return outputPath; // חייב להחזיר משהו
        }
      });

      return config;
    },

    specPattern: "cypress/e2e/**/*cy.js",
    baseUrl: "https://www.idigital.co.il",
  }
});