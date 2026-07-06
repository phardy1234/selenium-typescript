import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class JQueryMenuPage extends BasePage {
  private enabledLink = By.xpath("//a[text()='Enabled']");
  private downloadsLink = By.xpath("//a[text()='Downloads']");
  private disabledSubmenuLink = By.xpath("//a[text()='Should not see this']");
  private pdfLink = By.id("ui-id-5");
  private csvLink = By.id("ui-id-6");
  private excelLink = By.id("ui-id-7");

  async goto(): Promise<void> {
    await super.goto("/jqueryui/menu");
  }

  async hoverEnabled(): Promise<void> {
    const el = await this.findVisible(this.enabledLink);
    await this.driver.actions().move({ origin: el }).perform();
    // jQuery UI reveals the submenu on the mouseenter handler; give it a beat
    // to actually render before the next hover targets something inside it.
    await this.driver.wait(async () => (await this.driver.findElement(this.downloadsLink)).isDisplayed(), 5000);
  }

  async hoverDownloads(): Promise<void> {
    const el = await this.findVisible(this.downloadsLink);
    await this.driver.actions().move({ origin: el }).perform();
    await this.driver.wait(async () => (await this.driver.findElement(this.pdfLink)).isDisplayed(), 5000);
  }

  async downloadLinksVisible(): Promise<boolean[]> {
    const [pdf, csv, excel] = await Promise.all([
      this.driver.findElement(this.pdfLink),
      this.driver.findElement(this.csvLink),
      this.driver.findElement(this.excelLink),
    ]);
    return Promise.all([pdf.isDisplayed(), csv.isDisplayed(), excel.isDisplayed()]);
  }

  async isDisabledSubmenuVisible(): Promise<boolean> {
    const el = await this.driver.findElement(this.disabledSubmenuLink);
    return el.isDisplayed();
  }
}
