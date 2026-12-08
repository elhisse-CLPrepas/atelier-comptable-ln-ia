from pathlib import Path
import csv
from decimal import Decimal
from datetime import date
BASE=Path(__file__).resolve().parents[1]
def read(p):
    with p.open(encoding='utf-8-sig',newline='') as f: return list(csv.DictReader(f))
def controle(factures, banque):
    result=[]; seen={}; matched=set()
    for f in factures:
        k=(f['tiers'],f['facture']); preuve=f['ligne']; ref=f['facture']
        if k in seen:
            result.append([ref,'Doublon à isoler',seen[k]+' + '+preuve,'Vérifier la pièce originale']); continue
        seen[k]=preuve
        ms=[m for m in banque if (m['tiers'],m['reference'])==k]; matched.update(m['ligne'] for m in ms)
        preuve+=''.join(' + '+m['ligne'] for m in ms)
        try:
            ht,tva,ttc=map(Decimal,(f['ht'],f['tva'],f['ttc']))
            if not all(x.is_finite() for x in (ht,tva,ttc)): raise ValueError('montant non fini')
            if any(x < 0 or x != x.quantize(Decimal('0.01')) for x in (ht,tva,ttc)): raise ValueError('montant hors périmètre')
            if ht+tva!=ttc or not f['echeance']:
                result.append([ref,'À vérifier : TTC ou échéance incohérents/manquants',preuve,'Contrôler la source']); continue
            echeance=date.fromisoformat(f['echeance'])
            paiements=[Decimal(m['montant']) for m in ms]
            if any(not x.is_finite() or x < 0 or x != x.quantize(Decimal('0.01')) for x in paiements): raise ValueError('paiement hors périmètre')
            solde=ttc-sum(paiements,Decimal(0))
            if not solde.is_finite(): raise ValueError('solde non fini')
            statut='réglée' if solde==0 else 'surpaiement à vérifier' if solde<0 else 'échéance dépassée' if echeance<date(2026,12,9) else 'échéance à venir ou du jour'
            result.append([ref,f'Solde {solde} MAD ; {statut}',preuve,'Valider le rapprochement'])
        except (ValueError,ArithmeticError): result.append([ref,'À vérifier : format invalide',preuve,'Corriger la source'])
    for m in banque:
        if m['ligne'] not in matched: result.append([m['reference'],'Mouvement non rapproché : '+m['montant']+' MAD',m['ligne'],'Identifier la pièce'])
    return result
if __name__=='__main__':
    rows=controle(read(BASE/'entrees/factures.csv'),read(BASE/'entrees/banque.csv'))
    p=BASE/'livrables/anomalies.csv'; p.parent.mkdir(exist_ok=True)
    with p.open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f); writer.writerow(['reference','constat','preuve','action']); writer.writerows(rows)
    print(p)
