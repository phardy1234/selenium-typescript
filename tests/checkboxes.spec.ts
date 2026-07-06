import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { CheckboxesPage } from "../src/pages/CheckboxesPage";

describe("Checkboxes", function () {
  let driver: WebDriver;
  let page: CheckboxesPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new CheckboxesPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("starts with checkbox 1 unchecked and checkbox 2 checked", async function () {
    expect(await page.isChecked(0)).to.equal(false);
    expect(await page.isChecked(1)).to.equal(true);
  });

  it("toggles both checkboxes", async function () {
    await page.toggle(0);
    expect(await page.isChecked(0)).to.equal(true);

    await page.toggle(1);
    expect(await page.isChecked(1)).to.equal(false);
  });
});
