import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Produit, Categorie } from '../models/index';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  
  // Données fictives pour la démo
  private produitsData: Produit[] = [
    {
      id: 1,
      nom: 'Tomates Bio Premium',
      description: 'Tomates fraîches cultivées biologiquement, récoltées manuellement',
      prix: 45000,
      prixOriginal: 60000,
      reduction: 25,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/tomates.webp',
      vendeur: 'Ferme Verte',
      note: 4.8,
      nombreAvis: 245,
      stock: 150,
      unite: 'kg',
      estBio: true,
      estDeSaison: true,
      dateRecolte: '2026-04-10'
    },
    {
      id: 2,
      nom: 'Oignons Frais',
      description: 'Oignons rouges et blancs frais du marché local',
      prix: 25000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/oignons.webp',
      vendeur: 'Marché Frais',
      note: 4.5,
      nombreAvis: 128,
      stock: 200,
      unite: 'kg'
    },
    {
      id: 3,
      nom: 'Pommes Gala',
      description: 'Pommes douces et croquantes, délicieuses pour les enfants',
      prix: 55000,
      prixOriginal: 65000,
      reduction: 15,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/pommes.webp',
      vendeur: 'Verger du Soleil',
      note: 4.7,
      nombreAvis: 312,
      stock: 300,
      unite: 'kg'
    },
    {
      id: 4,
      nom: 'Carottes Bio',
      description: 'Carottes biologiques, riches en vitamines',
      prix: 35000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/carottes.webp',
      vendeur: 'Ferme Bio Côté',
      note: 4.6,
      nombreAvis: 189,
      stock: 250,
      unite: 'kg',
      estBio: true
    },
    {
      id: 5,
      nom: 'Piments Rouges Forts',
      description: 'Piments rouges piquants et parfumés, parfaits pour relever vos plats',
      prix: 15000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/tomates.webp',
      vendeur: 'Ferme Verte',
      note: 4.9,
      nombreAvis: 84,
      stock: 90,
      unite: 'kg'
    },
    {
      id: 6,
      nom: 'Salade Laitue Bio',
      description: 'Salade verte croquante fraîchement cueillie',
      prix: 12000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/carottes.webp',
      vendeur: 'Ferme Verte',
      note: 4.4,
      nombreAvis: 52,
      stock: 120,
      unite: 'pièce',
      estBio: true
    },
    {
      id: 7,
      nom: 'Ail Blanc d\'Afrique',
      description: 'Gousses d\'ail fort parfumées et de longue conservation',
      prix: 32000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/oignons.webp',
      vendeur: 'Marché Frais',
      note: 4.7,
      nombreAvis: 93,
      stock: 150,
      unite: 'kg'
    },
    {
      id: 8,
      nom: 'Gingembre Frais',
      description: 'Racines de gingembre fraîches et piquantes, idéales pour les jus et infusions',
      prix: 28000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/oignons.webp',
      vendeur: 'Marché Frais',
      note: 4.8,
      nombreAvis: 110,
      stock: 80,
      unite: 'kg'
    },
    {
      id: 9,
      nom: 'Poires Douces Beurre Hardy',
      description: 'Poires fondantes et juteuses au parfum délicat',
      prix: 58000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/pommes.webp',
      vendeur: 'Verger du Soleil',
      note: 4.5,
      nombreAvis: 48,
      stock: 110,
      unite: 'kg'
    },
    {
      id: 10,
      nom: 'Oranges Navel Juteuses',
      description: 'Oranges sucrées riches en vitamine C pour vos petits déjeuners',
      prix: 40000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/pommes.webp',
      vendeur: 'Verger du Soleil',
      note: 4.6,
      nombreAvis: 156,
      stock: 220,
      unite: 'kg'
    },
    {
      id: 11,
      nom: 'Pommes de terre Bio',
      description: 'Pommes de terre de conservation récoltées localement et sans traitement chimique',
      prix: 30000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/carottes.webp',
      vendeur: 'Ferme Bio Côté',
      note: 4.7,
      nombreAvis: 142,
      stock: 400,
      unite: 'kg',
      estBio: true
    },
    {
      id: 12,
      nom: 'Poireaux Bio Extra',
      description: 'Poireaux bio frais, parfaits pour les soupes et tartes salées',
      prix: 18000,
      categorie: 'Fruits & Légumes',
      image: 'assets/images/produits/carottes.webp',
      vendeur: 'Ferme Bio Côté',
      note: 4.5,
      nombreAvis: 76,
      stock: 130,
      unite: 'bottes',
      estBio: true
    }
  ];

  private categoriesData: Categorie[] = [
    { id: 1, nom: 'Fruits & Légumes', description: 'Produits frais', icone: '<img width="24" height="24" src="assets/icones/fruit_et_legume.webp" alt="legume" class="inline-block align-middle mr-1"/>' },
    { id: 2, nom: 'Produits Laitiers', description: 'Lait, fromage, yaourt', icone: '<img width="24" height="24" src="assets/icones/lait.webp" alt="lait" class="inline-block align-middle mr-1"/>' },
    { id: 3, nom: 'Produits Secs', description: 'Riz, pâtes, épices', icone: '<img width="24" height="24" src="assets/icones/produit_sec.webp" alt="produits secs" class="inline-block align-middle mr-1"/>' },
    { id: 4, nom: 'Bio & Écologique', description: 'Produits biologiques et éco-responsables', icone: '<img width="24" height="24" src="assets/icones/produit_bio.webp" alt="bio" class="inline-block align-middle mr-1"/>' }
  ];

  private produitsSubject = new BehaviorSubject<Produit[]>(this.produitsData);
  public produits$ = this.produitsSubject.asObservable();

  constructor() {}

  obtenirTousProduits(): Observable<Produit[]> {
    return this.produits$;
  }

  obtenirProduitParId(id: number): Observable<Produit | undefined> {
    return new Observable(observer => {
      const produit = this.produitsData.find(p => p.id === id);
      observer.next(produit);
      observer.complete();
    });
  }

  rechercherProduits(terme: string): Observable<Produit[]> {
    return new Observable(observer => {
      const resultats = this.produitsData.filter(p => 
        p.nom.toLowerCase().includes(terme.toLowerCase()) ||
        p.description.toLowerCase().includes(terme.toLowerCase())
      );
      observer.next(resultats);
      observer.complete();
    });
  }

  filtrerParCategorie(categorie: string): Observable<Produit[]> {
    return new Observable(observer => {
      const resultats = this.produitsData.filter(p => p.categorie === categorie);
      observer.next(resultats);
      observer.complete();
    });
  }

  obtenirCategories(): Observable<Categorie[]> {
    return new Observable(observer => {
      observer.next(this.categoriesData);
      observer.complete();
    });
  }

  obtenirProduitsPopulaires(): Observable<Produit[]> {
    return new Observable(observer => {
      const populaires = this.produitsData.sort((a, b) => b.nombreAvis - a.nombreAvis).slice(0, 8);
      observer.next(populaires);
      observer.complete();
    });
  }

  obtenirProduitsEnReduction(): Observable<Produit[]> {
    return new Observable(observer => {
      const enReduction = this.produitsData.filter(p => p.reduction && p.reduction > 0);
      observer.next(enReduction);
      observer.complete();
    });
  }

  obtenirProduitsParVendeur(vendeur: string): Observable<Produit[]> {
    return new Observable(observer => {
      const resultats = this.produitsData.filter(p => p.vendeur.toLowerCase() === vendeur.toLowerCase());
      observer.next(resultats);
      observer.complete();
    });
  }

  obtenirVendeurParNom(nom: string): Observable<any> {
    return new Observable(observer => {
      const vendeursDetails: { [key: string]: any } = {
        'Ferme Verte': {
          nom: 'Ferme Verte',
          description: 'Production locale de légumes de qualité biologique supérieure.',
          adresse: 'Yaoundé, Cameroun',
          telephone: '+237 677 889 900',
          note: 4.8,
          nombreEvaluations: 154,
          logo: 'assets/icones/default_user.webp'
        },
        'Marché Frais': {
          nom: 'Marché Frais',
          description: 'Grossiste de produits maraîchers frais de saison direct producteur.',
          adresse: 'Douala, Cameroun',
          telephone: '+237 699 112 233',
          note: 4.5,
          nombreEvaluations: 98,
          logo: 'assets/icones/default_user.webp'
        },
        'Verger du Soleil': {
          nom: 'Verger du Soleil',
          description: 'Spécialiste de la culture de fruits gorgés de soleil au cœur de nos vallées.',
          adresse: 'Bafoussam, Cameroun',
          telephone: '+237 655 443 322',
          note: 4.7,
          nombreEvaluations: 210,
          logo: 'assets/icones/default_user.webp'
        },
        'Ferme Bio Côté': {
          nom: 'Ferme Bio Côté',
          description: 'Agriculture raisonnée et labellisée bio, respectueuse de la biodiversité.',
          adresse: 'Garoua, Cameroun',
          telephone: '+237 688 776 655',
          note: 4.6,
          nombreEvaluations: 120,
          logo: 'assets/icones/default_user.webp'
        }
      };
      
      const details = vendeursDetails[nom] || {
        nom: nom,
        description: 'Vendeur de confiance sur la plateforme AgriMa.',
        adresse: 'Cameroun',
        telephone: 'Non renseigné',
        note: 4.5,
        nombreEvaluations: 10,
        logo: 'assets/icones/default_user.webp'
      };
      
      observer.next(details);
      observer.complete();
    });
  }
}
