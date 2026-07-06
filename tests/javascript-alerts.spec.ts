import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { AlertsPage } from "../src/pages/AlertsPage";

describe("JavaScript Alerts", function () {
  let driver: WebDriver;
  let page: AlertsPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new AlertsPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("accepts a plain alert", async function () {
    await page.triggerAlert();
    const text = await page.acceptDialog();
    expect(text).to.equal("I am a JS Alert");
    expect(await page.resultText()).to.equal("You successfully clicked an alert");
  });

  it("accepts a confirm dialog", async function () {
    await page.triggerConfirm();
    const text = await page.acceptDialog();
    expect(text).to.equal("I am a JS Confirm");
    expect(await page.resultText()).to.equal("You clicked: Ok");
  });

  it("dismisses a confirm dialog", async function () {
    await page.triggerConfirm();
    await page.dismissDialog();
    expect(await page.resultText()).to.equal("You clicked: Cancel");
  });

  it("answers a prompt dialog", async function () {
    await page.triggerPrompt();
    await page.answerPrompt("Selenium TypeScript");
    expect(await page.resultText()).to.equal("You entered: Selenium TypeScript");
  });

  it("dismisses a prompt dialog", async function () {
    await page.triggerPrompt();
    const alert = await driver.switchTo().alert();
    await alert.dismiss();
    expect(await page.resultText()).to.equal("You entered: null");
  });
});
