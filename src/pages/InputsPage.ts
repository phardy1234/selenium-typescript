import { By, Key } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class InputsPage extends BasePage {
  private numberInput = By.css("input[type='number']");

  async goto(): Promise<void> {
    await super.goto("/inputs");
  }

  async typeNumber(value: string): Promise<void> {
    const el = await this.findVisible(this.numberInput);
    await el.clear();
    await el.sendKeys(value);
  }

  async pressArrowUp(times = 1): Promise<void> {
    const el = await this.findVisible(this.numberInput);
    for (let i = 0; i < times; i++) {
      await el.sendKeys(Key.ARROW_UP);
    }
  }

  async value(): Promise<string> {
    const el = await this.findVisible(this.numberInput);
    return el.getAttribute("value");
  }
}
