import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class InfiniteScrollPage extends BasePage {
  private loadedBlocks = By.css(".jscroll-added");

  async goto(): Promise<void> {
    await super.goto("/infinite_scroll");
  }

  async loadedBlockCount(): Promise<number> {
    return (await this.findAll(this.loadedBlocks)).length;
  }

  async scrollToBottom(): Promise<void> {
    await this.driver.executeScript("window.scrollTo(0, document.body.scrollHeight);");
  }
}
