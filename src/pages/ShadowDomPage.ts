import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class ShadowDomPage extends BasePage {
  private hosts = By.css("my-paragraph");

  async goto(): Promise<void> {
    await super.goto("/shadowdom");
  }

  /**
   * Reads the actually-assigned slotted content of each custom element's shadow
   * root (no auto-piercing in Selenium, so this goes through executeScript).
   * `slot.textContent` returns the slot's own fallback children ("My default
   * text"), not what's assigned; `innerText` is unreliable in headless Chrome
   * for shadow content. `slot.assignedNodes()` is the direct, reliable way to
   * read what's really been distributed into the slot.
   */
  async shadowParagraphTexts(): Promise<string[]> {
    const hosts = await this.findAll(this.hosts);
    const texts: string[] = [];
    for (const host of hosts) {
      const text = await this.driver.executeScript<string>(
        `return arguments[0].shadowRoot.querySelector('slot')
           .assignedNodes()
           .map(n => n.textContent)
           .join(' ')
           .replace(/\\s+/g, ' ')
           .trim();`,
        host
      );
      texts.push(text);
    }
    return texts;
  }
}
