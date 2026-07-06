import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { createDriver, quitDriver } from "../src/driver";
import { UploadPage } from "../src/pages/UploadPage";

describe("File Upload", function () {
  let driver: WebDriver;
  let page: UploadPage;
  let filePath: string;
  let fileName: string;

  beforeEach(async function () {
    driver = await createDriver();
    page = new UploadPage(driver);
    await page.goto();

    fileName = `selenium-ts-upload-${Date.now()}.txt`;
    filePath = path.join(os.tmpdir(), fileName);
    fs.writeFileSync(filePath, "uploaded by the Selenium TypeScript framework\n");
  });

  afterEach(async function () {
    await quitDriver(driver);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  });

  it("uploads a file and shows it in the confirmation", async function () {
    await page.uploadFile(filePath);
    expect(await page.confirmationText()).to.equal("File Uploaded!");
    expect(await page.uploadedFileText()).to.equal(fileName);
  });
});
