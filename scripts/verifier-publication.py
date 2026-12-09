from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote,urlsplit
import zipfile,json
root=Path.cwd(); links=[]
class Parser(HTMLParser):
 def handle_starttag(self,tag,attrs):
  for key,value in attrs:
   if key in ('href','src') and value: links.append(value)
errors=[]
for name in ['index.html','atelier.html','support-formateur.html','seance.html']:
 links.clear(); Parser().feed((root/name).read_text(encoding='utf-8-sig'))
 for link in links:
  url=urlsplit(link)
  if not url.scheme and url.path and not (root/unquote(url.path)).exists(): errors.append([name,link])
assert not errors,errors
for name in ['Factures-fictives-LN-IA.zip','Kit-participant-hors-ligne.zip']:
 with zipfile.ZipFile(root/'ressources'/name) as z:
  assert z.testzip() is None
  assert len([n for n in z.namelist() if n.startswith(('ressources/01-','ressources/02-','ressources/03-','01-','02-','03-'))])==30
  assert not any('.git/' in n or '__pycache__' in n or n.startswith('~$') for n in z.namelist())
  if name.startswith('Kit'):
   for required in ['index.html','atelier.html','support-formateur.html','seance.html','docs/ETAT-FINAL-PRODUCTION.md']: assert required in z.namelist()
report={'date':'2026-12-09','pages_controlees':4,'liens_locaux_manquants':errors,'documents_fictifs':30,'archives_integres':2,'recette_navigateur':'indisponible'}
(root/'docs/preuve-controle-publication.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
