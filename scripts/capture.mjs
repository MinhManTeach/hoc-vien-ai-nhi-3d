import { chromium } from '@playwright/test';
const phase = process.argv[2] || 'sau';
const browser = await chromium.launch({headless:true});
for (const [name, width, height] of [['may-tinh',1440,1000],['dien-thoai',390,844]]) {
 const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:5173/');
 await page.locator('.welcome-bibi-img').waitFor();
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:`evidence/${phase}-${name}.png`});
 await page.locator('.welcome-start-btn').click();
 await page.screenshot({path:`evidence/${phase}-${name}-hoc-vien.png`});
 await page.close();
}
await browser.close();
console.log(`Đã chụp 4 ảnh ${phase}: máy tính 1440×1000, điện thoại 390×844.`);
