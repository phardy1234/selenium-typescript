import { By, Actions } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class ContextMenuPage extends BasePage {
  private hotSpot = By.id("hot-spot");

  async goto(): Promise<void> {
    await super.goto("/context_menu");
  }

  async rightClickHotSpot(): Promise<void> {
    const el = await this.findVisible(this.hotSpot);
    const actions = this.driver.actions() as Actions;
    await actions.contextClick(el).perform();
  }
}
