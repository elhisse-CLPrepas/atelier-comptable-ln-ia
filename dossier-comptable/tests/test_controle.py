import unittest,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from controle import controle,read,BASE
class TestControle(unittest.TestCase):
    def test_lot(self):
        f=read(BASE/'entrees/factures.csv'); b=read(BASE/'entrees/banque.csv'); rows=controle(f,b)
        self.assertEqual(len(rows),6)
        for ref,txt in [('F-101','Solde 0'),('F-102','Solde 800'),('F-103','À vérifier'),('F-104','Doublon'),('F-104','Solde 900'),('F-999','350 MAD')]:
            self.assertTrue(any(x[0]==ref and txt in x[1] for x in rows))
        b[2]['montant']='650'; self.assertTrue(any('Solde 750' in x[1] for x in controle(f,b)))
    def test_invalide(self):
        f=read(BASE/'entrees/factures.csv'); f[0]['ht']='abc'; self.assertIn('format invalide',controle(f,[])[0][1])
    def lot(self):
        return read(BASE/'entrees/factures.csv'),read(BASE/'entrees/banque.csv')
    def test_dates_meme_si_soldee(self):
        f,b=self.lot(); f[0]['echeance']='2026-02-30'
        self.assertIn('format invalide',controle(f,b)[0][1])
    def test_jour_reference(self):
        f,b=self.lot(); f[1]['echeance']='2026-12-09'
        self.assertIn('à venir ou du jour',controle(f,b)[1][1])
    def test_surpaiement(self):
        f,b=self.lot(); b[0]['montant']='1200.01'
        self.assertIn('Solde -0.01 MAD ; surpaiement',controle(f,b)[0][1])
    def test_montants_hors_perimetre(self):
        for value in ['NaN','Infinity','-1','0.001','abc']:
            with self.subTest(value=value):
                f,b=self.lot(); b[0]['montant']=value
                self.assertIn('format invalide',controle(f,b)[0][1])
    def test_decimal_exact(self):
        f,b=self.lot(); f[0].update(ht='0.10',tva='0.20',ttc='0.30'); b[0]['montant']='0.30'
        self.assertIn('Solde 0.00 MAD',controle(f,b)[0][1])
    def test_meme_reference_autre_tiers(self):
        f,b=self.lot(); f[1]['facture']='F-101'
        rows=controle(f,b)
        self.assertNotIn('Doublon',rows[1][1]); self.assertIn('Solde 2400',rows[1][1])
    def test_sans_paiement_et_sans_echeance(self):
        f,b=self.lot(); rows=controle(f,[])
        self.assertIn('Solde 1200',rows[0][1]); self.assertIn('À vérifier',rows[2][1])
    def test_vide(self):
        self.assertEqual(controle([],[]),[])
