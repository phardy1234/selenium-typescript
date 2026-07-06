import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class HoversPage extends BasePage {
  private figures = By.css(".figure");

  async goto(): Promise<void> {
    await super.goto("/hovers");
  }

  async hoverUser(index: number): Promise<void> {
    const figures = await this.findAll(this.figures);
    await this.driver.actions().move({ origin: figures[index] }).perform();
  }

  async captionText(index: number): Promise<string> {
    const figures = await this.findAll(this.figures);
    return figures[index].findElement(By.css(".figcaption h5")).getText();
  }

  async profileLinkHref(index: number): Promise<string> {
    const figures = await this.findAll(this.figures);
    return figures[index].findElement(By.css(".figcaption a")).getAttribute("href");
  }
}
