import { WebDriver } from "selenium-webdriver";
import { expect } from "chai";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { createDriver, quitDriver, DOWNLOAD_DIR, waitForDownload } from "../src/driver";
import { UploadPage } from "../src/pages/UploadPage";
import { DownloadPage } from "../src/pages/DownloadPage";

// /download lists files from a shared, globally-writable demo server, so we
// don't rely on any pre-existing entry (it's constantly changing from other
// automated suites hitting the same public instance). Instead we upload a
// uniquely-named file of our own first, then download that exact file back.
describe("File Download", function () {
  let driver: WebDriver;
  let fileName: string;
  let sourcePath: string;

  beforeEach(async function () {
    driver = await createDriver();
    const upload = new UploadPage(driver);
    await upload.goto();

    fileName = `selenium-ts-download-${Date.now()}.txt`;
    sourcePath = path.join(os.tmpdir(), fileName);
    fs.writeFileSync(sourcePath, "content for the download test\n");
    await upload.uploadFile(sourcePath);
  });

  afterEach(async function () {
    await quitDriver(driver);
    if (fs.existsSync(sourcePath)) fs.unlinkSync(sourcePath);
    const downloaded = path.join(DOWNLOAD_DIR, fileName);
    if (fs.existsSync(downloaded)) fs.unlinkSync(downloaded);
  });

  it("downloads the uploaded file from the File Downloader page", async function () {
    const page = new DownloadPage(driver);
    await page.goto();
    expect(await page.fileLinkExists(fileName)).to.equal(true);

    await page.clickFile(fileName);
    const downloadedName = await waitForDownload((f) => f === fileName, 15000);
    expect(downloadedName).to.equal(fileName);
  });
});
