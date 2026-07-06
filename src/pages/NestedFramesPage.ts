import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export interface FrameTexts {
  left: string;
  middle: string;
  right: string;
  bottom: string;
}

export class NestedFramesPage extends BasePage {
  async goto(): Promise<void> {
    await super.goto("/nested_frames");
  }

  async readAllFrameTexts(): Promise<FrameTexts> {
    await this.driver.switchTo().frame("frame-top");

    await this.driver.switchTo().frame("frame-left");
    const left = (await this.driver.findElement(By.css("body")).getText()).trim();
    await this.driver.switchTo().parentFrame();

    await this.driver.switchTo().frame("frame-middle");
    const middle = await this.driver.findElement(By.id("content")).getText();
    await this.driver.switchTo().parentFrame();

    await this.driver.switchTo().frame("frame-right");
    const right = (await this.driver.findElement(By.css("body")).getText()).trim();
    await this.driver.switchTo().defaultContent();

    await this.driver.switchTo().frame("frame-bottom");
    const bottom = (await this.driver.findElement(By.css("body")).getText()).trim();
    await this.driver.switchTo().defaultContent();

    return { left, middle, right, bottom };
  }
}
