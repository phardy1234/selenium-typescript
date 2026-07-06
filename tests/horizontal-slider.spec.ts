import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { HorizontalSliderPage } from "../src/pages/HorizontalSliderPage";

describe("Horizontal Slider", function () {
  let driver: WebDriver;
  let page: HorizontalSliderPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new HorizontalSliderPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("starts at 0", async function () {
    expect(await page.value()).to.equal("0");
  });

  it("increases the value with the right arrow key", async function () {
    await page.increase(3);
    expect(await page.value()).to.equal("1.5");
  });
});
