import { Builder, WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import path from "path";
import fs from "fs";

export const BASE_URL = "https://the-internet.herokuapp.com";
export const DOWNLOAD_DIR = path.resolve(__dirname, "..", "downloads");

if (!fs.existsSync(DOWNLOAD_DIR)) {
  fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
}

/** Builds a fresh Chrome WebDriver. Headless by default; set HEADLESS=false to watch it run. */
export async function createDriver(): Promise<WebDriver> {
  const options = new chrome.Options();

  if (process.env.HEADLESS !== "false") {
    options.addArguments("--headless=new");
  }
  options.addArguments("--window-size=1400,1000", "--disable-gpu", "--no-sandbox");

  // Point downloads at a known folder so tests don't hunt for the OS default
  // Downloads directory. (Geolocation permission is granted per-test via CDP
  // in GeolocationPage — this Chrome preference alone does not satisfy it.)
  options.setUserPreferences({
    "download.default_directory": DOWNLOAD_DIR,
    "download.prompt_for_download": false,
    "safebrowsing.enabled": true,
  });

  const driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();

  // Headless Chrome blocks downloads by default regardless of the prefs above;
  // it must be explicitly allowed via this CDP call.
  const chromeDriver = driver as unknown as chrome.Driver;
  await chromeDriver.setDownloadPath(DOWNLOAD_DIR);

  return driver;
}

export async function quitDriver(driver: WebDriver): Promise<void> {
  await driver.quit();
}

/** Polls DOWNLOAD_DIR for a completed (non .crdownload) file matching `predicate`. */
export async function waitForDownload(
  predicate: (filename: string) => boolean,
  timeoutMs = 15000
): Promise<string> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const files = fs.readdirSync(DOWNLOAD_DIR).filter((f) => !f.endsWith(".crdownload"));
    const match = files.find(predicate);
    if (match) return match;
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error(`Timed out waiting for a download matching the predicate in ${DOWNLOAD_DIR}`);
}
