import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { DropdownPage } from "../src/pages/DropdownPage";

describe("Dropdown", function () {
  let driver: WebDriver;
  let page: DropdownPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new DropdownPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("selects Option 1", async function () {
    await page.selectOption("1");
    expect(await page.selectedText()).to.equal("Option 1");
  });

  it("selects Option 2", async function () {
    await page.selectOption("2");
    expect(await page.selectedText()).to.equal("Option 2");
  });
});
