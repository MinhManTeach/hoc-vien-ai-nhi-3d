import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const manifest = JSON.parse(readFileSync(new URL('../evidence/asset-codex/portrait-manifest.json', import.meta.url), 'utf8')) as {id:string;sha256:string}[];
test('60 robot khác nhau tải được và gắn đúng từng bài của 5 lớp', async ({ page, request }) => {
 test.setTimeout(180_000);
 expect(manifest).toHaveLength(60);
 expect(new Set(manifest.map(r=>r.sha256)).size).toBe(60);
 for(const robot of manifest){
  const response=await request.get(`/assets/robots/${robot.id}.webp`);
  expect(response.ok(),robot.id).toBeTruthy();
  expect(createHash('sha256').update(await response.body()).digest('hex'),robot.id).toBe(robot.sha256);
 }
 for(let grade=1;grade<=5;grade++){
  const curriculum=readFileSync(new URL(`../src/data/grade${grade}Curriculum.ts`,import.meta.url),'utf8');
  const assignments=[...curriculum.matchAll(/id: '((?:g[2-5]-)?bai-\d+)'[\s\S]*?robotImage: '([^']+)'/g)];
  expect(assignments).toHaveLength(12);
  for(const [,id,image] of assignments)expect(image).toBe(`assets/robots/${id}.webp`);
  await page.goto('/');
  await page.locator('.welcome-grade-card').nth(grade-1).click();
  await page.locator('.welcome-start-btn').click();
  await page.locator('.progress-pill-btn').click();
  const entries=page.locator('.drawer-item');
  await expect(entries).toHaveCount(12);
  for(const lesson of [1,12]){
   await entries.nth(lesson-1).click();
   const image=page.locator('.modal-header-robot');
   const id=`${grade===1?'':`g${grade}-`}bai-${lesson}`;
   await expect(image).toHaveAttribute('src',`assets/robots/${id}.webp`);
   await expect(image).toHaveJSProperty('complete',true);
   await expect(image).toHaveJSProperty('naturalWidth',320);
   await page.getByRole('button',{name:'Đóng',exact:true}).click();
   if(lesson===1)await page.locator('.progress-pill-btn').click();
  }
 }
});
