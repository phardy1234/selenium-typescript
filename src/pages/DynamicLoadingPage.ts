import { By, until } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class DynamicLoadingPage extends BasePage {
  private startButton = By.css("#start button");
  private finishHeading = By.css("#finish h4");

  async goto(example: 1 | 2): Promise<void> {
    await super.goto(`/dynamic_loading/${example}`);
  }

  async start(): Promise<void> {
    await this.click(this.startButton);
  }

  async waitForFinishText(): Promise<string> {
    const el = await this.driver.wait(until.elementLocated(this.finishHeading), 10000);
    await this.driver.wait(until.elementIsVisible(el), 10000);
    return el.getText();
  }
}
