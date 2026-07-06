import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { ForgotPasswordPage } from "../src/pages/ForgotPasswordPage";

describe("Forgot Password", function () {
  let driver: WebDriver;
  let page: ForgotPasswordPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new ForgotPasswordPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("submits an e-mail and reaches the retrieve-password endpoint", async function () {
    // The demo site's /forgot_password POST handler is known to return a 500
    // Internal Server Error for any submission — this is the site's own bug,
    // not a defect in the test. We assert we actually reached that endpoint.
    await page.submit("test@example.com");
    expect(await page.currentUrl()).to.contain("/forgot_password");
    const body = await driver.executeScript<string>("return document.body.innerText");
    expect(body).to.contain("Internal Server Error");
  });
});
