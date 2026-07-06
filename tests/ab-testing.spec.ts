import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("A/B Testing", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/abtest`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("renders one of the two known A/B variants", async function () {
    const heading = await driver.findElement(By.css("#content h3")).getText();
    expect(["A/B Test Control", "A/B Test Variation 1"]).to.include(heading);
  });
});
