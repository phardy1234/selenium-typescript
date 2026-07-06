import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Slow Resources", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("renders its own content promptly even though a background resource is slow", async function () {
    await driver.get(`${BASE_URL}/slow`);
    const heading = await driver.findElement(By.css("#content h3")).getText();
    expect(heading).to.equal("Slow Resources");
  });
});
