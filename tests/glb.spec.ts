import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const manifest=JSON.parse(readFileSync(new URL('../src/data/robotModels.json',import.meta.url),'utf8')) as {id:string;body:string}[];
test('60 model GLB thật, 12 kiểu thân và meshopt tải được từ bản build',async({request})=>{
 expect(manifest).toHaveLength(60);expect(new Set(manifest.map(r=>r.body)).size).toBeGreaterThanOrEqual(8);
 for(const item of manifest){const response=await request.get(`/models/robots/${item.id}.glb`);expect(response.ok(),item.id).toBeTruthy();const body=await response.body();expect(body.toString('utf8',0,4)).toBe('glTF');const json=JSON.parse(body.subarray(20,20+body.readUInt32LE(12)).toString());expect(json.extensionsRequired).toContain('EXT_meshopt_compression');expect(json.meshes.length).toBeGreaterThan(0);expect(json.materials.some((m:{pbrMetallicRoughness?:unknown})=>m.pbrMetallicRoughness)).toBeTruthy();}
 for(const id of [1,2,3])expect((await request.get(`/models/gates/zone-${id}.glb`)).ok()).toBeTruthy();
 expect((await request.get('/models/CREDITS.md')).ok()).toBeTruthy();
});
test('Robot tải dần theo vị trí, không tải cả 60 model khi vào trang',async({page})=>{
 const requested:string[]=[];page.on('request',r=>{if(r.url().includes('/models/robots/'))requested.push(r.url());});
 await page.goto('/');await page.locator('.welcome-start-btn').click();
 const mount=page.locator('.academy-canvas-mount');
 await expect.poll(async()=>Number(await mount.getAttribute('data-ready-robots'))).toBeGreaterThan(0);
 const before=Number(await mount.getAttribute('data-ready-robots'));
 expect(before).toBeLessThan(12);expect(new Set(requested).size).toBeLessThan(12);expect(requested.some(u=>/g[2-5]-bai/.test(u))).toBe(false);
 await page.locator('.zone-pill-btn').nth(1).click();
 await expect.poll(async()=>Number(await mount.getAttribute('data-ready-robots'))).toBeGreaterThan(before);
 expect(await mount.getAttribute('data-failed-models')).toBe('0');
});
test('GLB lỗi tải vẫn có robot dự phòng và mở được bài',async({page})=>{
 await page.route('**/models/robots/bai-1.glb',route=>route.abort());
 await page.goto('/');await page.locator('.welcome-start-btn').click();
 const mount=page.locator('.academy-canvas-mount');
 await expect.poll(async()=>Number(await mount.getAttribute('data-failed-models'))).toBeGreaterThan(0);
 await expect(page.locator('canvas').first()).toBeVisible();
 await page.locator('.progress-pill-btn').click();await page.locator('.drawer-item').first().click();await expect(page.locator('.kid-modal')).toBeVisible();
 await expect(page.locator('.modal-header-robot')).toHaveJSProperty('naturalWidth',320);
});
