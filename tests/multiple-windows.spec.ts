import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { MultipleWindowsPage } from "../src/pages/MultipleWindowsPage";

describe("Multiple Windows", function () {
  let driver: WebDriver;
  let page: MultipleWindowsPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new MultipleWindowsPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("opens a new window with the expected heading and can switch back", async function () {
    const originalHandle = await page.openNewWindow();
    expect(await page.newWindowHeading()).to.equal("New Window");

    await page.switchBackTo(originalHandle);
    expect(await driver.getCurrentUrl()).to.contain("/windows");
  });
});
