import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class DownloadPage extends BasePage {
  async goto(): Promise<void> {
    await super.goto("/download");
  }

  async gotoSecure(user: string, pass: string): Promise<void> {
    await this.driver.get(`https://${user}:${pass}@the-internet.herokuapp.com/download_secure`);
  }

  async clickFile(name: string): Promise<void> {
    await this.click(By.linkText(name));
  }

  async fileLinkExists(name: string): Promise<boolean> {
    return (await this.findAll(By.linkText(name))).length > 0;
  }
}
