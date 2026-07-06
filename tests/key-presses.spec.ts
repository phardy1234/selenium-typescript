import { WebDriver, Key } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver } from "../src/driver";
import { KeyPressesPage } from "../src/pages/KeyPressesPage";

describe("Key Presses", function () {
  let driver: WebDriver;
  let page: KeyPressesPage;

  beforeEach(async function () {
    driver = await createDriver();
    page = new KeyPressesPage(driver);
    await page.goto();
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("reports the name of the key pressed", async function () {
    await page.pressKey("a");
    expect(await page.resultText()).to.equal("You entered: A");
  });

  it("reports ESCAPE for the escape key", async function () {
    // Note: Key.ENTER is deliberately not exercised here — the target input
    // sits in a bare <form> with no submit button, so Enter triggers the
    // browser's native submit-on-Enter behavior and reloads the page
    // mid-keystroke (a real quirk of this page, not a test bug).
    await page.pressKey(Key.ESCAPE);
    expect(await page.resultText()).to.equal("You entered: ESCAPE");
  });
});
