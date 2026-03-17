import { test, expect } from '@playwright/test';

test('scrape dental videos', async ({ page }) => {
  await page.goto('https://www.porterslakedental.com/dental-videos');
  
  // Wait for the video gallery to load
  await page.waitForTimeout(10000); 

  const frame = page.frames().find(f => f.url().includes('optiopublishing.com'));
  
  let videos = [];
  if (frame) {
    console.log('Found Optio iframe, attempting to scrape...');
    videos = await frame.evaluate(() => {
      const items = Array.from(document.querySelectorAll('.video-item, .video-thumb, .video-link, a[data-video]'));
      return items.map(item => ({
        title: item.innerText || item.getAttribute('title') || 'Untitled Video',
        description: '',
        category: 'Dental Education'
      }));
    });
  }

  if (videos.length === 0) {
    console.log('No videos found in iframe, falling back to main page headings...');
    videos = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h2, h3, h4'));
      return headings
        .filter(h => h.innerText.length > 3 && !['Hours', 'Contact', 'Phone', 'Email', 'Main navigation', 'quick links'].includes(h.innerText))
        .map(h => ({
          title: h.innerText,
          description: h.nextElementSibling?.tagName === 'P' ? h.nextElementSibling.innerText : 'Learn more about ' + h.innerText.toLowerCase() + '.',
          category: 'Dental Education'
        }));
    });
  }

  console.log('SCRAPED_DATA_START');
  console.log(JSON.stringify(videos, null, 2));
  console.log('SCRAPED_DATA_END');
});
