import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { LoginPage } from "../src/pages/LoginPage";

describe("Form Authentication", function () {
  let driver: WebDriver;
  let page: LoginPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new LoginPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("logs in successfully with valid credentials and can log back out", async function () {
    await page.login("tomsmith", "SuperSecretPassword!");
    expect(await page.currentUrl()).to.contain("/secure");
    expect(await page.flashText()).to.contain("You logged into a secure area");

    await page.logout();
    expect(await page.currentUrl()).to.contain("/login");
    expect(await page.flashText()).to.contain("You logged out");
  });

  it("rejects an invalid username", async function () {
    await page.login("not-a-user", "SuperSecretPassword!");
    expect(await page.flashText()).to.contain("Your username is invalid");
  });

  it("rejects an invalid password", async function () {
    await page.login("tomsmith", "wrong-password");
    expect(await page.flashText()).to.contain("Your password is invalid");
  });
});
