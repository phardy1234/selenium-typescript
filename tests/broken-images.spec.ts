import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Broken Images", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/broken_images`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("detects at least one broken image via naturalWidth", async function () {
    const images = await driver.findElements(By.css(".example img"));
    expect(images).to.have.length(3);

    const naturalWidths: number[] = await Promise.all(
      images.map((img) => driver.executeScript<number>("return arguments[0].naturalWidth;", img))
    );
    const brokenCount = naturalWidths.filter((w) => w === 0).length;
    expect(brokenCount).to.be.greaterThan(0);
  });
});
