import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class AddRemoveElementsPage extends BasePage {
  private addButton = By.css("button[onclick='addElement()']");
  private deleteButtons = By.css("button.added-manually");

  async goto(): Promise<void> {
    await super.goto("/add_remove_elements/");
  }

  async addElement(): Promise<void> {
    await this.click(this.addButton);
  }

  async deleteButtonCount(): Promise<number> {
    return (await this.findAll(this.deleteButtons)).length;
  }

  async deleteFirst(): Promise<void> {
    const buttons = await this.findAll(this.deleteButtons);
    await buttons[0].click();
  }
}
