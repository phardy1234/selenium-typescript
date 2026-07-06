import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class UploadPage extends BasePage {
  private fileInput = By.id("file-upload");
  private submitButton = By.id("file-submit");
  private confirmationHeading = By.css("#content h3");
  private uploadedFileName = By.id("uploaded-files");

  async goto(): Promise<void> {
    await super.goto("/upload");
  }

  async uploadFile(absolutePath: string): Promise<void> {
    await (await this.findVisible(this.fileInput)).sendKeys(absolutePath);
    await this.click(this.submitButton);
  }

  async confirmationText(): Promise<string> {
    return this.text(this.confirmationHeading);
  }

  async uploadedFileText(): Promise<string> {
    return this.text(this.uploadedFileName);
  }
}
