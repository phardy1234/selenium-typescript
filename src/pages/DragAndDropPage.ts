import { By } from "selenium-webdriver";
import { BasePage } from "./BasePage";

// This page's native HTML5 drag-and-drop does not respond reliably to Selenium's
// Actions-based drag-and-drop (a well-known limitation of synthetic HTML5 DnD
// events). This dispatches the dragstart/drop/dragend sequence directly with a
// stub DataTransfer, which is the documented working pattern for this page.
const DRAG_DROP_SCRIPT = `
function createEvent(typeOfEvent) {
  var event = document.createEvent("CustomEvent");
  event.initCustomEvent(typeOfEvent, true, true, null);
  event.dataTransfer = {
    data: {},
    setData: function (key, value) { this.data[key] = value; },
    getData: function (key) { return this.data[key]; }
  };
  return event;
}
function dispatchEvent(element, event, transferData) {
  if (transferData !== undefined) { event.dataTransfer = transferData; }
  if (element.dispatchEvent) { element.dispatchEvent(event); }
  else if (element.fireEvent) { element.fireEvent("on" + event.type, event); }
}
function simulateHTML5DragAndDrop(sourceNode, destinationNode) {
  var dragStartEvent = createEvent('dragstart');
  dispatchEvent(sourceNode, dragStartEvent);
  var dropEvent = createEvent('drop');
  dispatchEvent(destinationNode, dropEvent, dragStartEvent.dataTransfer);
  var dragEndEvent = createEvent('dragend');
  dispatchEvent(sourceNode, dragEndEvent, dropEvent.dataTransfer);
}
simulateHTML5DragAndDrop(arguments[0], arguments[1]);
`;

export class DragAndDropPage extends BasePage {
  private columnA = By.id("column-a");
  private columnB = By.id("column-b");

  async goto(): Promise<void> {
    await super.goto("/drag_and_drop");
  }

  async dragAOntoB(): Promise<void> {
    const a = await this.findVisible(this.columnA);
    const b = await this.findVisible(this.columnB);
    await this.driver.executeScript(DRAG_DROP_SCRIPT, a, b);
  }

  async headerA(): Promise<string> {
    return this.text(By.css("#column-a header"));
  }

  async headerB(): Promise<string> {
    return this.text(By.css("#column-b header"));
  }
}
