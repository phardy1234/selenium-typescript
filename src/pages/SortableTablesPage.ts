import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class SortableTablesPage extends BasePage {
  async goto(): Promise<void> {
    await super.goto("/tables");
  }

  async rowCount(tableId: string): Promise<number> {
    return (await this.findAll(By.css(`#${tableId} tbody tr`))).length;
  }

  async sortTable2By(columnClass: string): Promise<void> {
    await this.click(By.css(`#table2 thead .${columnClass}`));
  }

  async table2Column(columnClass: string): Promise<string[]> {
    const cells = await this.findAll(By.css(`#table2 tbody .${columnClass}`));
    return Promise.all(cells.map((c) => c.getText()));
  }
}
