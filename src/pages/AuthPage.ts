import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class AuthPage extends BasePage {
  private heading = By.css("#content h3");
  private message = By.css("#content p");

  async gotoBasicAuth(user: string, pass: string): Promise<void> {
    await this.driver.get(`https://${user}:${pass}@the-internet.herokuapp.com/basic_auth`);
  }

  async gotoDigestAuth(user: string, pass: string): Promise<void> {
    await this.driver.get(`https://${user}:${pass}@the-internet.herokuapp.com/digest_auth`);
  }

  async getHeading(): Promise<string> {
    return this.text(this.heading);
  }

  async getMessage(): Promise<string> {
    return this.text(this.message);
  }
}
