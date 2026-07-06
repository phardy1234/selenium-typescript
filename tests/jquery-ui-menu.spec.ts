import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { JQueryMenuPage } from "../src/pages/JQueryMenuPage";

describe("JQuery UI Menus", function () {
  let driver: WebDriver;
  let page: JQueryMenuPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new JQueryMenuPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("reveals nested Downloads submenu links via a hover chain", async function () {
    await page.hoverEnabled();
    await page.hoverDownloads();
    const [pdf, csv, excel] = await page.downloadLinksVisible();
    expect(pdf).to.equal(true);
    expect(csv).to.equal(true);
    expect(excel).to.equal(true);
  });

  it("does not reveal the Disabled item's submenu", async function () {
    expect(await page.isDisabledSubmenuVisible()).to.equal(false);
  });
});
