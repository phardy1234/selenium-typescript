import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { NestedFramesPage } from "../src/pages/NestedFramesPage";

describe("Nested Frames", function () {
  let driver: WebDriver;
  let page: NestedFramesPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new NestedFramesPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("reads text from every nested frame", async function () {
    const frameTexts = await page.readAllFrameTexts();
    expect(frameTexts.left).to.equal("LEFT");
    expect(frameTexts.middle).to.equal("MIDDLE");
    expect(frameTexts.right).to.equal("RIGHT");
    expect(frameTexts.bottom).to.equal("BOTTOM");
  });
});
