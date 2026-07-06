import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { InfiniteScrollPage } from "../src/pages/InfiniteScrollPage";

describe("Infinite Scroll", function () {
  let driver: WebDriver;
  let page: InfiniteScrollPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new InfiniteScrollPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("loads more content blocks as the page is scrolled", async function () {
    await driver.sleep(1500); // let the initial jscroll page load settle
    const before = await page.loadedBlockCount();

    await page.scrollToBottom();
    await driver.wait(async () => (await page.loadedBlockCount()) > before, 10000);
    const after = await page.loadedBlockCount();

    expect(after).to.be.greaterThan(before);
  });
});
