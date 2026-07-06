import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class CheckboxesPage extends BasePage {
  private checkboxes = By.css("#checkboxes input[type='checkbox']");

  async goto(): Promise<void> {
    await super.goto("/checkboxes");
  }

  async isChecked(index: number): Promise<boolean> {
    const boxes = await this.findAll(this.checkboxes);
    return boxes[index].isSelected();
  }

  async toggle(index: number): Promise<void> {
    const boxes = await this.findAll(this.checkboxes);
    await boxes[index].click();
  }
}
