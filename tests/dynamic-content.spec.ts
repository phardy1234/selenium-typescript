import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { DynamicContentPage } from "../src/pages/DynamicContentPage";

describe("Dynamic Content", function () {
  let driver: WebDriver;
  let page: DynamicContentPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new DynamicContentPage(driver);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("renders three text blocks", async function () {
    await page.goto();
    const snippets = await page.textSnippets();
    expect(snippets).to.have.length(3);
    snippets.forEach((s) => expect(s.length).to.be.greaterThan(0));
  });

  it("with_content=static still renders three well-formed text blocks", async function () {
    // Despite the name, ?with_content=static does not pin all three blocks
    // across reloads on this site (observed: only some stay fixed) — so this
    // asserts the endpoint renders correctly rather than an exact-repeat claim.
    await page.goto(true);
    const snippets = await page.textSnippets();
    expect(snippets).to.have.length(3);
    snippets.forEach((s) => expect(s.length).to.be.greaterThan(0));
  });
});
