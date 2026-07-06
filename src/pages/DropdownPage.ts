import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class DropdownPage extends BasePage {
  private dropdown = By.id("dropdown");

  async goto(): Promise<void> {
    await super.goto("/dropdown");
  }

  async selectOption(value: string): Promise<void> {
    const select = await this.findVisible(this.dropdown);
    const option = await select.findElement(By.css(`option[value='${value}']`));
    await option.click();
  }

  async selectedText(): Promise<string> {
    const select = await this.findVisible(this.dropdown);
    const option = await select.findElement(By.css("option[selected]"));
    return option.getText();
  }
}
