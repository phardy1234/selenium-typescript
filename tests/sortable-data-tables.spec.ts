import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { SortableTablesPage } from "../src/pages/SortableTablesPage";

describe("Sortable Data Tables", function () {
  let driver: WebDriver;
  let page: SortableTablesPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new SortableTablesPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("both example tables render 4 data rows", async function () {
    expect(await page.rowCount("table1")).to.equal(4);
    expect(await page.rowCount("table2")).to.equal(4);
  });

  it("sorts table 2 by Last Name ascending then descending", async function () {
    await page.sortTable2By("last-name");
    expect(await page.table2Column("last-name")).to.deep.equal(["Bach", "Conway", "Doe", "Smith"]);

    await page.sortTable2By("last-name");
    expect(await page.table2Column("last-name")).to.deep.equal(["Smith", "Doe", "Conway", "Bach"]);
  });
});
