import { By, until } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class DynamicControlsPage extends BasePage {
  private removeAddButton = By.css("#checkbox-example button");
  private checkbox = By.css("#checkbox input[type='checkbox']");
  private enableDisableButton = By.css("#input-example button");
  private textInput = By.css("#input-example input[type='text']");
  private message = By.id("message");

  async goto(): Promise<void> {
    await super.goto("/dynamic_controls");
  }

  async toggleCheckbox(): Promise<void> {
    await this.click(this.removeAddButton);
    await this.driver.wait(until.elementLocated(this.message), 8000);
  }

  async toggleInput(): Promise<void> {
    await this.click(this.enableDisableButton);
    await this.driver.wait(until.elementLocated(this.message), 8000);
  }

  async messageText(): Promise<string> {
    return this.text(this.message);
  }

  async checkboxPresent(): Promise<boolean> {
    return (await this.findAll(this.checkbox)).length > 0;
  }

  async isInputEnabled(): Promise<boolean> {
    const el = await this.findVisible(this.textInput);
    return (await el.getAttribute("disabled")) === null;
  }
}
