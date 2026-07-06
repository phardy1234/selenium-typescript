import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("JavaScript onload event error", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/javascript_error`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("describes the page's purpose in the body text", async function () {
    const body = await driver.executeScript<string>("return document.body.innerText");
    expect(body).to.contain("This page has a JavaScript error in the onload event");
  });

  it("actually throws a JS error on load", async function () {
    const logs = await driver.manage().logs().get("browser");
    const hasError = logs.some((entry) => entry.level.name === "SEVERE");
    expect(hasError).to.equal(true);
  });
});
