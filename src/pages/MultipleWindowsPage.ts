import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class MultipleWindowsPage extends BasePage {
  private newWindowLink = By.css("a[target='_blank']");
  // /windows/new has no #content wrapper (a bare minimal-layout page, like basic/digest auth).
  private heading = By.css("h3");

  async goto(): Promise<void> {
    await super.goto("/windows");
  }

  /** Clicks the link, switches into the new window, and returns the original window's handle. */
  async openNewWindow(): Promise<string> {
    const originalHandle = await this.driver.getWindowHandle();
    await this.click(this.newWindowLink);
    await this.driver.wait(async () => (await this.driver.getAllWindowHandles()).length > 1, 10000);
    const handles = await this.driver.getAllWindowHandles();
    const newHandle = handles.find((h) => h !== originalHandle)!;
    await this.driver.switchTo().window(newHandle);
    return originalHandle;
  }

  async newWindowHeading(): Promise<string> {
    return this.text(this.heading);
  }

  async switchBackTo(handle: string): Promise<void> {
    await this.driver.switchTo().window(handle);
  }
}
