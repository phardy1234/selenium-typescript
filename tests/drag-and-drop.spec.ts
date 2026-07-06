import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { DragAndDropPage } from "../src/pages/DragAndDropPage";

describe("Drag and Drop", function () {
  let driver: WebDriver;
  let page: DragAndDropPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new DragAndDropPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("swaps column headers after dragging A onto B", async function () {
    expect(await page.headerA()).to.equal("A");
    expect(await page.headerB()).to.equal("B");

    await page.dragAOntoB();

    expect(await page.headerA()).to.equal("B");
    expect(await page.headerB()).to.equal("A");
  });
});
