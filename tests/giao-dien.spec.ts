import { test, expect } from '@playwright/test';

test('Chọn đủ 5 lớp, bắt đầu và điều hướng học viện không lỗi', async ({ page }) => {
 const errors: string[] = [];
 page.on('pageerror', error => errors.push(error.message));
 page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
 const response = await page.goto('/');
 expect(response?.ok()).toBeTruthy();
 await expect(page.getByRole('dialog')).toBeVisible();
 await expect(page.locator('canvas').first()).toBeVisible();
 await page.evaluate(() => document.fonts.ready);
 for (const grade of [2,3,4,5,1]) {
  const card = page.locator('.welcome-grade-card').nth(grade-1);
  await card.click();
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.welcome-start-btn')).toContainText(`Lớp ${grade}`);
 }
 // CTA phải nằm trong khung nhìn ngay cả trước khi cuộn phần bài giới thiệu.
 await page.locator('.storybook-welcome').evaluate(el => { el.scrollTop = 0; });
 const cta = await page.locator('.welcome-start-btn').boundingBox();
 expect(cta).not.toBeNull();
 expect(cta!.y).toBeGreaterThanOrEqual(0);
 expect(cta!.y + cta!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
 await page.locator('.welcome-start-btn').click();
 await expect(page.locator('.storybook-welcome')).toHaveCount(0);
 await page.getByRole('button', {name:'Hướng dẫn điều khiển', exact:true}).click();
 await expect(page.locator('.guide-card')).toBeVisible();
 await page.getByRole('button', {name:'Đã hiểu, tiếp tục chơi!'}).click();
 await page.locator('.progress-pill-btn').click();
 await expect(page.locator('.drawer-item')).toHaveCount(12);
 await page.locator('.drawer-item').first().click();
 await expect(page.locator('.kid-modal')).toBeVisible();
 await page.locator('.kid-tab').nth(1).click();
 await expect(page.locator('.activity-instruction')).toBeVisible();
 await page.getByRole('button', {name:'Đóng', exact:true}).click();
 await page.locator('.exam-pill-btn').click();
 await expect(page.locator('.cert-modal')).toBeVisible();
 await expect(page.locator('.remaining-chips .jump-chip')).toHaveCount(12);
 expect(errors, 'Không được có lỗi console hoặc JavaScript').toEqual([]);
});

test('Không tràn ngang, chữ và nút chọn lớp đủ vùng chạm', async ({ page }) => {
 await page.goto('/');
 const sizes = await page.locator('.welcome-grade-card').evaluateAll(elements => elements.map(el => {
  const r = el.getBoundingClientRect(); return { width:r.width, height:r.height };
 }));
 for (const size of sizes) { expect(size.width).toBeGreaterThanOrEqual(44); expect(size.height).toBeGreaterThanOrEqual(44); }
 for (const selector of ['.storybook-welcome','.welcome-body','.welcome-grade-card']) {
  const overflow = await page.locator(selector).evaluateAll(els => els.some(el => el.scrollWidth > el.clientWidth + 1));
  expect(overflow, `${selector} không được tràn ngang`).toBe(false);
 }
 await page.emulateMedia({ reducedMotion:'reduce' });
 await expect(page.locator('.storybook-welcome')).toHaveCSS('animation-name','none');
});

test('Chọn lớp bằng bàn phím, giữ tiêu điểm trong màn chào', async ({ page }) => {
 await page.goto('/');
 const cards = page.locator('.welcome-grade-card');
 await expect(cards.nth(0)).toBeFocused();
 await page.keyboard.press('Shift+Tab');
 await expect(page.locator('.welcome-start-btn')).toBeFocused();
 await page.keyboard.press('Tab');
 await expect(cards.nth(0)).toBeFocused();
 await page.keyboard.press('Tab');
 await page.keyboard.press('Enter');
 await expect(cards.nth(1)).toHaveAttribute('aria-pressed', 'true');
 await expect(page.locator('.selected-grade-detail')).toContainText('Lớp 2');
 await expect(page.locator('.welcome-start-btn')).toContainText('Lớp 2');
 await page.locator('.welcome-start-btn').click();
 for (const selector of ['.grade-chip-btn','.progress-pill-btn','.exam-pill-btn','.help-circle-btn','.zone-pill-btn']) {
  const boxes = await page.locator(selector).evaluateAll(elements => elements.map(el => {
   const r = el.getBoundingClientRect(); return { x:r.x, y:r.y, w:r.width, h:r.height };
  }));
  for (const b of boxes) {
   expect(b.w,selector).toBeGreaterThanOrEqual(44);
   expect(b.h,selector).toBeGreaterThanOrEqual(44);
   expect(b.x,selector).toBeGreaterThanOrEqual(0);
   expect(b.x+b.w,selector).toBeLessThanOrEqual(page.viewportSize()!.width+1);
   expect(b.y+b.h,selector).toBeLessThanOrEqual(page.viewportSize()!.height+1);
  }
 }
});
