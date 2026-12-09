from pathlib import Path
from html import escape
import zipfile
import re
r=Path.cwd()
# Guide web de projection issu du support existant, sans modifier le PPTX source.
source=(r/'docs/PRESENTATION.md').read_text(encoding='utf-8-sig')
sections=[]
for block in source.split('\n## ')[1:]:
    title,_,body=block.partition('\n')
    paragraphs=''
    in_table=False
    for line in body.splitlines():
        if line.startswith('|'):
            cells=[c.strip() for c in line.strip('|').split('|')]
            if all(set(c)<=set('-: ') for c in cells): continue
            if not in_table: paragraphs+='<div class="table-wrap"><table>'; in_table=True
            paragraphs+='<tr>'+''.join('<td>'+escape(c)+'</td>' for c in cells)+'</tr>'
        else:
            if in_table: paragraphs+='</table></div>'; in_table=False
            if line.startswith('### '): paragraphs+='<h3>'+escape(line[4:])+'</h3>'
            elif line.strip(): paragraphs+='<p>'+escape(line)+'</p>'
    if in_table: paragraphs+='</table></div>' 
    sections.append('<section><h2>'+escape(title)+'</h2>'+paragraphs+'</section>')
page='''<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Support formateur · LN-IA</title><link rel="stylesheet" href="assets/portail.css"><style>main{max-width:1100px}section{min-height:80vh;font-size:1.3rem}h2{font-size:2.8rem}nav{padding:1rem;position:sticky;top:0;background:white;border-bottom:1px solid #ccd}section p{max-width:960px}@media print{nav{display:none}section{break-after:page;min-height:0;padding:1cm 0;font-size:14pt}h2{font-size:24pt}}</style><nav><a href="index.html">Portail</a><a href="seance.html">Conduire la séance</a><a href="atelier.html#pratiquer">Dix prompts</a></nav><main><section><p class="eyebrow">SUPPORT FORMATEUR · 9 DÉCEMBRE 2026</p><h1>Le comptable augmenté</h1><p>Comprendre · Pratiquer · Produire · Valider</p><p>OPTIMA CONSEIL · Marrakech · 12 participants · 6 binômes</p><p>Support web complémentaire au PowerPoint. Les références réglementaires citées sont des points à vérifier par le formateur ; aucune règle juridique nouvelle n’est affirmée.</p></section>'''+''.join(sections)+ '</main></html>'
(r/'support-formateur.html').write_text(page,encoding='utf-8')
(r/'seance.html').write_text('''<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Conduire et clôturer la séance · LN-IA</title><link rel="stylesheet" href="assets/portail.css"><style>textarea{display:block;width:100%;min-height:6rem;font:inherit}label{display:block;margin:1rem 0}input{font:inherit}fieldset{margin:2rem 0;border:1px solid #ccd;padding:1.5rem}@media print{header,button{display:none}section{padding:1rem 0}fieldset{break-inside:avoid}}</style><header><a href="index.html">Retour au portail</a><a href="support-formateur.html">Support formateur</a></header><main><section><p class="eyebrow">FEUILLE DE SÉANCE · 9 DÉCEMBRE 2026</p><h1>Préparer, animer, clôturer.</h1><p>Cette fiche peut être imprimée et remplie à la main. Les champs ci-dessous ne sont pas sauvegardés : imprimez avec les champs renseignés avant de fermer.</p><h2>Avant l’accueil</h2><ul><li>Attribuer B01 à B06, un opérateur et un relecteur ; inverser après P05.</li><li>Ouvrir le portail et les deux PWA sur chacun des six postes.</li><li>Télécharger le pack ZIP et les exemples avant la séance.</li><li>Tester un export réel et sa réouverture ; vérifier le binôme dans les fichiers.</li><li>Pour le parcours sans réseau, garder les fichiers locaux et les exemples de réponses. Les assistants externes nécessitent Internet.</li></ul><h2>Le déroulé</h2><p>09:00–10:00 Comprendre · 10:00–10:15 Pause · 10:15–12:15 Dix prompts · 12:15–13:15 Déjeuner · 13:15–14:15 VS Code · 14:15–14:30 Pause · 14:30–15:30 Factures · 15:30–16:00 Bilan.</p><h2>Les critères de remise</h2><ul><li>Deux dossiers lisibles : prompts renseignés et réponses/contrôles ; le ZIP de la PWA contient leurs sous-dossiers.</li><li>Sources et lignes citées, V1 conservée, corrections V2 motivées et décision du relecteur.</li><li>Portfolio des ateliers, preuve des tests et bilan individuel.</li><li>Sauvegarde de reprise : JSON de l’atelier initial ou ZIP complet de la PWA concernée.</li></ul><p>Les deux PWA ont des espaces de stockage distincts. Leurs sauvegardes ne sont pas interchangeables.</p><h2>Bilan individuel · dix minutes</h2><p>Chaque critère vaut 0 (absent), 1 (avec aide), 2 (autonome). Cible pédagogique : 8/10, sans erreur critique non corrigée.</p><ol><li>Expliquer assistant, agent et automatisation.</li><li>Écrire une consigne avec source, sortie et contrôle.</li><li>Calculer 2 400 − 1 000 − 650 = 750 MAD.</li><li>Identifier un risque et le contrôle associé.</li><li>Nommer la décision qui reste à l’humain.</li></ol><fieldset><legend>Bilan à renseigner</legend><label>Code binôme / participant <input></label><label>Score / 10 <input type="number" min="0" max="10"></label><label>Preuves et correction nécessaire<textarea></textarea></label></fieldset><h2>Décision de séance</h2><fieldset><legend>Formateur et référent métier</legend><label>Responsable et date <input></label><label>Décision : prêt / prêt sous conditions / report <input></label><label>Réserves, preuves et responsables<textarea></textarea></label></fieldset><h2>Après l’atelier</h2><p>Vérifier les exports avant d’effacer les brouillons des postes partagés. Choisir un pilote fictif, un responsable et un relecteur. Rejouer à J+7, stabiliser à J+14, mesurer à J+21 ; décider de poursuivre, corriger ou arrêter le 8 janvier 2027.</p><a class="button" href="ressources/Kit-participant-hors-ligne.zip" download>Télécharger le kit hors ligne</a></section></main></html>''',encoding='utf-8')
p=r/'index.html'; text=p.read_text(encoding='utf-8-sig'); text=text.replace('<h3>Comprendre et présenter</h3>','<h3>Comprendre et présenter</h3><a href="support-formateur.html">Support web du formateur</a><a href="seance.html">Fiche de séance et bilan imprimable</a><a href="ressources/Kit-participant-hors-ligne.zip" download>Kit participant hors ligne · ZIP</a>'); p.write_text(text,encoding='utf-8')
# Fichiers pédagogiques du kit ; ne pas embarquer les dépôts, caches, brouillons ou documents de suivi interne.
with zipfile.ZipFile(r/'ressources/Kit-participant-hors-ligne.zip','w',zipfile.ZIP_DEFLATED) as z:
    for name in ['index.html','atelier.html','support-formateur.html','seance.html','README.md','Dossier-Web-Formation-Comptable-Augmente-LN-IA.html']:
        if name.endswith('.html'):
            offline=(r/name).read_text(encoding='utf-8-sig')
            offline=re.sub(r'<a[^>]*href="ressources/Kit-participant-hors-ligne.zip"[^>]*>.*?</a>', '<p>Kit participant : vous utilisez la copie extraite.</p>', offline)
            z.writestr(name,offline)
        else: z.write(r/name,name)
    for folder in ['assets','AUTEUR-LN-IA','prompts','docs','dossier-comptable']:
        for f in (r/folder).rglob('*'):
            if f.is_file() and '__pycache__' not in f.parts and not any(p.startswith('.') for p in f.relative_to(r).parts): z.write(f,f.relative_to(r))
    for folder in ['01-Modeles-Word','02-Factures-PDF','03-Affiches-PNG']:
        for f in (r/'ressources'/folder).iterdir(): z.write(f,f.relative_to(r))
    z.write(r/'ressources/Factures-fictives-LN-IA.zip','ressources/Factures-fictives-LN-IA.zip')
    for f in r.glob('*.pptx'):
        if not f.name.startswith('~$'): z.write(f,f.name)
print('Support web, fiche de séance et kit produits.')
