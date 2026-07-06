import { WebDriver, By } from "selenium-webdriver";
import { expect } from "chai";
import { createDriver, quitDriver, BASE_URL } from "../src/driver";

describe("Challenging DOM", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await createDriver();
    await driver.get(`${BASE_URL}/challenging_dom`);
  });

  afterEach(async function () {
    await quitDriver(driver);
  });

  it("renders 3 buttons despite randomly-generated ids", async function () {
    const buttons = await driver.findElements(By.css("a.button"));
    expect(buttons).to.have.length(3);
  });

  it("renders the data table with expected headers and rows", async function () {
    const headers = await Promise.all(
      (await driver.findElements(By.css("table thead th"))).map((h) => h.getText())
    );
    expect(headers).to.deep.equal(["Lorem", "Ipsum", "Dolor", "Sit", "Amet", "Diceret", "Action"]);

    const rows = await driver.findElements(By.css("table tbody tr"));
    expect(rows.length).to.be.greaterThan(0);
  });
});
