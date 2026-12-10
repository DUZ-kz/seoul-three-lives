from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
with ZipFile('delivery/Seoul-source.zip','w',ZIP_DEFLATED) as z:
 for p in Path('.').rglob('*'):
  if p.is_file() and not any(x in p.parts for x in ['node_modules','dist','delivery','.git']):z.write(p,p)
with ZipFile('delivery/Seoul-GitHub-Pages.zip','w',ZIP_DEFLATED) as z:
 for p in Path('dist').rglob('*'):
  if p.is_file():z.write(p,p.relative_to('dist'))
with ZipFile('delivery/Seoul-offline.zip','w',ZIP_DEFLATED) as z:
 for name in ['Seoul.html','Libre-Baskerville-LICENSE.txt','Public-Sans-LICENSE.txt']:z.write(Path('delivery')/name,name)
print('Updated source, hosting, and offline packages.')
