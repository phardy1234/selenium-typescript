import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { ShadowDomPage } from "../src/pages/ShadowDomPage";

describe("Shadow DOM", function () {
  let driver: WebDriver;
  let page: ShadowDomPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new ShadowDomPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("reads slotted content out of each shadow root", async function () {
    const texts = await page.shadowParagraphTexts();
    expect(texts).to.have.length(2);
    expect(texts[0]).to.contain("Let's have some different text!");
    expect(texts[1]).to.contain("In a list!");
  });
});
