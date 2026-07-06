import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class KeyPressesPage extends BasePage {
  private target = By.id("target");
  private result = By.id("result");

  async goto(): Promise<void> {
    await super.goto("/key_presses");
  }

  async pressKey(key: string): Promise<void> {
    await (await this.findVisible(this.target)).sendKeys(key);
  }

  async resultText(): Promise<string> {
    return this.text(this.result);
  }
}
