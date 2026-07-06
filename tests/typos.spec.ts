import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Typos", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/typos`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("describes the page's purpose (the typo itself is randomized per load)", async function () {
    const text = await driver.findElement(By.css("#content")).getText();
    expect(text).to.contain("This example demonstrates a typo being introduced");
    expect(text).to.contain("It does it randomly on each page load");
  });
});
