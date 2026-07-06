import { By, until } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  private usernameInput = By.id("username");
  private passwordInput = By.id("password");
  private submitButton = By.css("button[type='submit']");
  private flash = By.id("flash");
  private logoutButton = By.css("a.button.secondary");

  async goto(): Promise<void> {
    await super.goto("/login");
  }

  async login(username: string, password: string): Promise<void> {
    const u = await this.findVisible(this.usernameInput);
    await u.clear();
    await u.sendKeys(username);
    const p = await this.findVisible(this.passwordInput);
    await p.clear();
    await p.sendKeys(password);
    await this.click(this.submitButton);
    await this.driver.wait(until.elementLocated(this.flash), 10000);
  }

  async flashText(): Promise<string> {
    return this.text(this.flash);
  }

  async logout(): Promise<void> {
    await this.click(this.logoutButton);
    await this.driver.wait(until.urlContains("/login"), 10000);
  }
}
