import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { AuthPage } from "../src/pages/AuthPage";

describe("Digest Authentication", function () {
  let driver: WebDriver;
  let page: AuthPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new AuthPage(driver);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("authenticates successfully with valid credentials embedded in the URL", async function () {
    await page.gotoDigestAuth("admin", "admin");
    expect(await page.getHeading()).to.equal("Digest Auth");
    expect(await page.getMessage()).to.contain("Congratulations");
  });
});
