"""Verify the delivered files and ensure curriculum content did not change."""
import hashlib,json,pathlib,re,subprocess
root=pathlib.Path(__file__).resolve().parents[1]
base='14647de5e9bf4804daeb49b13457938c7814a4ce'
manifest=[]
for grade in range(1,6):
 path=f'src/data/grade{grade}Curriculum.ts'
 source=(root/path).read_text()
 original=subprocess.check_output(['git','show',f'{base}:{path}'],cwd=root,text=True)
 normalized=re.sub(r"assets/robots/(?:g[2-5]-)?bai-(\d+)\.webp",r'assets/robot-bai-\1.jpg',source)
 assert normalized==original, f'Curriculum changed: {path}'
 rows=list(re.finditer(r"id: '((?:g[2-5]-)?bai-\d+)'[\s\S]*?shortTitle: '([^']*)'[\s\S]*?robotImage: '([^']+)'",source))
 assert len(rows)==12
 for row in rows:
  id,title,image=row.groups()
  assert image==f'assets/robots/{id}.webp'
  data=(root/'public'/image).read_bytes()
  assert data[:4]==b'RIFF' and data[8:12]==b'WEBP'
  manifest.append(dict(grade=grade,id=id,title=title,image=image,bytes=len(data),sha256=hashlib.sha256(data).hexdigest()))
assert len(manifest)==60 and len({m['sha256'] for m in manifest})==60
code=['lessonRobots.ts','worldScenery.ts','zoneGateways.ts']
report=dict(base=base,lessons=60,uniquePortraits=60,curriculumUnchangedExceptPortraitPaths=True,
 portraitBytes=sum(m['bytes'] for m in manifest),
 newProceduralSourceBytes=sum((root/'src/three'/p).stat().st_size for p in code),robots=manifest)
(root/'evidence/asset-codex/asset-audit.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
print(json.dumps({k:v for k,v in report.items() if k!='robots'},indent=2))
