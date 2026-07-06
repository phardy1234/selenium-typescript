import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class DynamicContentPage extends BasePage {
  private textBlocks = By.css("#content .large-10.columns.large-centered .large-10.columns");

  async goto(staticContent = false): Promise<void> {
    await super.goto(`/dynamic_content${staticContent ? "?with_content=static" : ""}`);
  }

  async textSnippets(): Promise<string[]> {
    const els = await this.findAll(this.textBlocks);
    return Promise.all(els.map((e) => e.getText()));
  }
}
