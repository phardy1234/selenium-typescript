import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { WysiwygEditorPage } from "../src/pages/WysiwygEditorPage";

describe("WYSIWYG Editor", function () {
  let driver: WebDriver;
  let page: WysiwygEditorPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new WysiwygEditorPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("starts with the default placeholder text", async function () {
    expect(await page.getContentText()).to.equal("Your content goes here.");
  });

  it("accepts new content and renders it in the editable iframe", async function () {
    await page.setContent("<p>Hello from Selenium TypeScript</p>");
    expect(await page.getContentText()).to.equal("Hello from Selenium TypeScript");
    expect(await page.renderedBodyText()).to.equal("Hello from Selenium TypeScript");
  });
});
