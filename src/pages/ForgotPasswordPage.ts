import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class ForgotPasswordPage extends BasePage {
  private emailInput = By.id("email");
  private submitButton = By.id("form_submit");

  async goto(): Promise<void> {
    await super.goto("/forgot_password");
  }

  async submit(email: string): Promise<void> {
    await (await this.findVisible(this.emailInput)).sendKeys(email);
    await this.click(this.submitButton);
  }
}
