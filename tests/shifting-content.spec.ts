import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Shifting Content", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/shifting_content`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("links to all three shifting-content examples", async function () {
    const links = await Promise.all(
      (await driver.findElements(By.css("#content a"))).map((l) => l.getAttribute("href"))
    );
    expect(links).to.include(`${BASE_URL}/shifting_content/menu`);
    expect(links).to.include(`${BASE_URL}/shifting_content/image`);
    expect(links).to.include(`${BASE_URL}/shifting_content/list`);
  });

  it("Example 3 (list) renders list items even though their order shifts per load", async function () {
    await driver.get(`${BASE_URL}/shifting_content/list`);
    const container = await driver.findElement(By.css(".row .large-6"));
    const lines = (await container.getText())
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    expect(lines).to.include("Important Information You're Looking For");
  });
});
