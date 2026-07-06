import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Large & Deep DOM", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/large`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("renders a deeply nested tree (~50 levels) without timing out", async function () {
    const nested = await driver.findElements(By.css(".parent div"));
    expect(nested.length).to.be.greaterThan(40);
  });

  it("renders the large 50x50 sibling table", async function () {
    const cells = await driver.findElements(By.css("table td"));
    expect(cells).to.have.length(2500);
  });
});
