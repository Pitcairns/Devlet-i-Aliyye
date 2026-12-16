import json, pathlib, urllib.request, hashlib
P=pathlib.Path
for target in ['prep','check','checkpost']:
 P(target).mkdir(exist_ok=True)
credits=json.load(open('../../dist/divan/models/credits.json'))
for uid, name in json.load(open('web.json'))['sections'].items():
 model=credits[name]
 path=P(uid+'.glb')
 if not path.exists():
  assert model['source'].startswith('https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/')
  urllib.request.urlretrieve(model['source'],path)
 assert path.stat().st_size==model['original']
 assert hashlib.sha256(path.read_bytes()).hexdigest()==json.load(open('hashes.json'))[name]
