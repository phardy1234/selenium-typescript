import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Frames", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/frames`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("links to Nested Frames and iFrame", async function () {
    const links = await driver.findElements(By.css("#content a"));
    const hrefs = await Promise.all(links.map((l) => l.getAttribute("href")));
    expect(hrefs).to.include(`${BASE_URL}/nested_frames`);
    expect(hrefs).to.include(`${BASE_URL}/iframe`);
  });

  it("navigates to the iFrame page", async function () {
    await driver.findElement(By.linkText("iFrame")).click();
    expect(await driver.getCurrentUrl()).to.contain("/iframe");
  });
});
