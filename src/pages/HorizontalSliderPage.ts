import { By, Key } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class HorizontalSliderPage extends BasePage {
  private slider = By.css("input[type='range']");
  private rangeValue = By.id("range");

  async goto(): Promise<void> {
    await super.goto("/horizontal_slider");
  }

  async increase(times = 1): Promise<void> {
    const el = await this.findVisible(this.slider);
    // A plain click() lands on the element's center, which for a range input
    // jumps the thumb straight to that position's value before we ever press
    // an arrow key. Focus it via JS instead so the starting value is untouched.
    await this.driver.executeScript("arguments[0].focus();", el);
    for (let i = 0; i < times; i++) {
      await el.sendKeys(Key.ARROW_RIGHT);
    }
  }

  async value(): Promise<string> {
    return this.text(this.rangeValue);
  }
}
