import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { HoversPage } from "../src/pages/HoversPage";

describe("Hovers", function () {
  let driver: WebDriver;
  let page: HoversPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new HoversPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("reveals each user's caption and profile link on hover", async function () {
    for (let i = 0; i < 3; i++) {
      await page.hoverUser(i);
      expect(await page.captionText(i)).to.equal(`name: user${i + 1}`);
      expect(await page.profileLinkHref(i)).to.contain(`/users/${i + 1}`);
    }
  });
});
