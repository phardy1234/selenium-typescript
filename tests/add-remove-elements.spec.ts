import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { AddRemoveElementsPage } from "../src/pages/AddRemoveElementsPage";

describe("Add/Remove Elements", function () {
  let driver: WebDriver;
  let page: AddRemoveElementsPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new AddRemoveElementsPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("adds and removes Delete buttons", async function () {
    expect(await page.deleteButtonCount()).to.equal(0);

    await page.addElement();
    await page.addElement();
    await page.addElement();
    expect(await page.deleteButtonCount()).to.equal(3);

    await page.deleteFirst();
    expect(await page.deleteButtonCount()).to.equal(2);
  });
});
