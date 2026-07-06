import { By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import { BasePage } from "./BasePage";
import { BASE_URL } from "../driver";

export class GeolocationPage extends BasePage {
  private button = By.css("button");
  private result = By.id("demo");

  async goto(): Promise<void> {
    // Headless Chrome has no real location provider and denies the permission
    // prompt by default; a Chrome *preference* for geolocation isn't enough to
    // satisfy it either — it needs an explicit CDP grant plus a mock position.
    const chromeDriver = this.driver as unknown as chrome.Driver;
    await chromeDriver.sendDevToolsCommand("Browser.grantPermissions", {
      origin: BASE_URL,
      permissions: ["geolocation"],
    });
    await chromeDriver.sendDevToolsCommand("Emulation.setGeolocationOverride", {
      latitude: 51.5074,
      longitude: -0.1278,
      accuracy: 100,
    });
    await super.goto("/geolocation");
  }

  async requestLocation(): Promise<void> {
    await this.click(this.button);
    await this.driver.wait(until.elementLocated(By.id("lat-value")), 10000);
  }

  async latitude(): Promise<string> {
    return this.text(By.id("lat-value"));
  }

  async longitude(): Promise<string> {
    return this.text(By.id("long-value"));
  }
}
