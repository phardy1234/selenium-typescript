import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class WysiwygEditorPage extends BasePage {
  private iframe = By.css("iframe#mce_0_ifr");
  private editorBody = By.id("tinymce");

  async goto(path = "/tinymce"): Promise<void> {
    await super.goto(path);
    // TinyMCE's `activeEditor` reference exists before its async init finishes;
    // calling setContent too early gets silently clobbered once init completes,
    // so we wait for the `initialized` flag rather than just the object's presence.
    await this.driver.wait(
      () =>
        this.driver.executeScript<boolean>(
          "return !!(window.tinymce && window.tinymce.activeEditor && window.tinymce.activeEditor.initialized);"
        ),
      15000
    );
  }

  /** Sets content via TinyMCE's own JS API — synthetic keyboard events don't
   * reliably reach its contenteditable iframe body in headless Chrome. */
  async setContent(html: string): Promise<void> {
    await this.driver.executeScript("tinymce.activeEditor.setContent(arguments[0]);", html);
  }

  async getContentText(): Promise<string> {
    return this.driver.executeScript<string>("return tinymce.activeEditor.getContent({ format: 'text' });");
  }

  /** Confirms the API-set content is actually reflected in the rendered iframe. */
  async renderedBodyText(): Promise<string> {
    const frame = await this.findVisible(this.iframe);
    await this.driver.switchTo().frame(frame);
    const text = await this.text(this.editorBody);
    await this.driver.switchTo().defaultContent();
    return text;
  }
}
