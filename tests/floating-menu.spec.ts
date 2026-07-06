import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Floating Menu", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/floating_menu`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("shows Home/News/Contact/About links", async function () {
    const links = await Promise.all(
      (await driver.findElements(By.css("#menu li a"))).map((l) => l.getText())
    );
    expect(links).to.deep.equal(["Home", "News", "Contact", "About"]);
  });

  it("stays present and displayed after scrolling the page", async function () {
    // The menu repositions itself via JS on scroll rather than plain CSS
    // position:fixed (confirmed: computed position is "absolute"), so this
    // checks it survives a scroll rather than asserting an exact pixel offset.
    await driver.executeScript("window.scrollTo(0, 1000);");
    await driver.sleep(300);
    const menu = await driver.findElement(By.id("menu"));
    expect(await menu.isDisplayed()).to.equal(true);
  });
});
