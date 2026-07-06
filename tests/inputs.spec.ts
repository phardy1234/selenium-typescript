import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { InputsPage } from "../src/pages/InputsPage";

describe("Inputs", function () {
  let driver: WebDriver;
  let page: InputsPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new InputsPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("accepts typed numeric input", async function () {
    await page.typeNumber("42");
    expect(await page.value()).to.equal("42");
  });

  it("increments the value with the up arrow key", async function () {
    await page.typeNumber("5");
    await page.pressArrowUp(3);
    expect(await page.value()).to.equal("8");
  });
});
