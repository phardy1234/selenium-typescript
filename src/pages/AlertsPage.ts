import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class AlertsPage extends BasePage {
  private alertButton = By.css("button[onclick='jsAlert()']");
  private confirmButton = By.css("button[onclick='jsConfirm()']");
  private promptButton = By.css("button[onclick='jsPrompt()']");
  private result = By.id("result");

  async goto(): Promise<void> {
    await super.goto("/javascript_alerts");
  }

  async triggerAlert(): Promise<void> {
    await this.click(this.alertButton);
  }

  async triggerConfirm(): Promise<void> {
    await this.click(this.confirmButton);
  }

  async triggerPrompt(): Promise<void> {
    await this.click(this.promptButton);
  }

  async acceptDialog(): Promise<string> {
    const alert = await this.driver.switchTo().alert();
    const text = await alert.getText();
    await alert.accept();
    return text;
  }

  async dismissDialog(): Promise<string> {
    const alert = await this.driver.switchTo().alert();
    const text = await alert.getText();
    await alert.dismiss();
    return text;
  }

  async answerPrompt(answer: string): Promise<void> {
    const alert = await this.driver.switchTo().alert();
    await alert.sendKeys(answer);
    await alert.accept();
  }

  async resultText(): Promise<string> {
    return this.text(this.result);
  }
}
