import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { DynamicLoadingPage } from "../src/pages/DynamicLoadingPage";

describe("Dynamic Loading", function () {
  let driver: WebDriver;
  let page: DynamicLoadingPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new DynamicLoadingPage(driver);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("Example 1: reveals a hidden element after loading", async function () {
    await page.goto(1);
    await page.start();
    expect(await page.waitForFinishText()).to.equal("Hello World!");
  });

  it("Example 2: renders a new element after loading", async function () {
    await page.goto(2);
    await page.start();
    expect(await page.waitForFinishText()).to.equal("Hello World!");
  });
});
