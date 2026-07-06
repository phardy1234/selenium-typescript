import { WebDriver, By, until, WebElement } from "selenium-webdriver";
import { BASE_URL } from "../driver";

const DEFAULT_TIMEOUT = 10000;

export class BasePage {
  constructor(protected driver: WebDriver) {}

  async goto(path: string): Promise<void> {
    await this.driver.get(`${BASE_URL}${path}`);
  }

  async find(locator: By, timeout = DEFAULT_TIMEOUT): Promise<WebElement> {
    return this.driver.wait(until.elementLocated(locator), timeout);
  }

  async findVisible(locator: By, timeout = DEFAULT_TIMEOUT): Promise<WebElement> {
    const el = await this.find(locator, timeout);
    await this.driver.wait(until.elementIsVisible(el), timeout);
    return el;
  }

  async findAll(locator: By): Promise<WebElement[]> {
    return this.driver.findElements(locator);
  }

  async click(locator: By): Promise<void> {
    const el = await this.findVisible(locator);
    await el.click();
  }

  async text(locator: By): Promise<string> {
    const el = await this.findVisible(locator);
    return el.getText();
  }

  async bodyText(): Promise<string> {
    return this.text(By.css("body"));
  }

  async currentUrl(): Promise<string> {
    return this.driver.getCurrentUrl();
  }
}
