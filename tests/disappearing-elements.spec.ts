import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

const KNOWN_LINKS = ["Home", "About", "Contact Us", "Portfolio", "Gallery"];

describe("Disappearing Elements", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/disappearing_elements`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("always shows the Home link, and any other links shown are from the known set", async function () {
    // This page intentionally randomizes which nav links render on each load,
    // so we assert against the known set/pattern rather than an exact list.
    const links = await driver.findElements(By.css("ul li a"));
    const texts = await Promise.all(links.map((l) => l.getText()));

    expect(texts).to.contain("Home");
    texts.forEach((t) => expect(KNOWN_LINKS).to.include(t));
  });
});
