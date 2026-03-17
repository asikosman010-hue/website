const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.porterslakedental.com/');
  
  const videos = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('video source, video')).map(el => el.src || el.currentSrc);
  });

  console.log(JSON.stringify(videos, null, 2));
  await browser.close();
})();
