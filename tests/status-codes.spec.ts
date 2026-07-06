import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Status Codes", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("links to the 200/301/404/500 sub-pages", async function () {
    await driver.get(`${BASE_URL}/status_codes`);
    const links = await Promise.all(
      (await driver.findElements(By.css("#content a"))).map((l) => l.getText())
    );
    expect(links).to.include.members(["200", "301", "404", "500"]);
  });

  ["200", "301", "404", "500"].forEach((code) => {
    it(`/status_codes/${code} reports the ${code} status code in its body text`, async function () {
      await driver.get(`${BASE_URL}/status_codes/${code}`);
      const text = await driver.findElement(By.css("#content")).getText();
      expect(text).to.contain(`This page returned a ${code} status code`);
    });
  });
});
