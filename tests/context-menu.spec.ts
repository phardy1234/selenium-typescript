import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { ContextMenuPage } from "../src/pages/ContextMenuPage";

describe("Context Menu", function () {
  let driver: WebDriver;
  let page: ContextMenuPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new ContextMenuPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("right-clicking the hot spot triggers a JS alert", async function () {
    await page.rightClickHotSpot();
    const alert = await driver.switchTo().alert();
    expect(await alert.getText()).to.equal("You selected a context menu");
    await alert.accept();
  });
});
