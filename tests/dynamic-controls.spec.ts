import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { DynamicControlsPage } from "../src/pages/DynamicControlsPage";

describe("Dynamic Controls", function () {
  let driver: WebDriver;
  let page: DynamicControlsPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new DynamicControlsPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("removes the checkbox after clicking Remove", async function () {
    expect(await page.checkboxPresent()).to.equal(true);
    await page.toggleCheckbox();
    expect(await page.messageText()).to.equal("It's gone!");
    expect(await page.checkboxPresent()).to.equal(false);
  });

  it("enables the text input after clicking Enable", async function () {
    expect(await page.isInputEnabled()).to.equal(false);
    await page.toggleInput();
    expect(await page.messageText()).to.equal("It's enabled!");
    expect(await page.isInputEnabled()).to.equal(true);
  });
});
