import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProducteurService, ProduitProducteur, CommandeProducteur, StatistiquesProducteur } from '../../services/producteur.service';

@Component({
  selector: 'app-producteur',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-shell min-h-screen relative !bg-transparent">
      <div class="fixed inset-0 bg-cover bg-center bg-no-repeat z-0 animate-ken-burns" style="background-image: url('assets/images/champs.png');"></div>
      <div class="fixed inset-0 bg-slate-900/30 pointer-events-none z-10"></div>
      <div class="page-container mx-auto max-w-7xl px-4 py-8 relative z-20">
        <div class="bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl p-6 md:p-8">
        <!-- En-tête -->
        <div class="page-header">
          <h1>Dashboard Producteur</h1>
          <p>Gérez vos produits, commandes et performances</p>
        </div>

        <!-- Onglets de navigation -->
        <div class="flex gap-2 border-b-2 border-slate-200 mb-8 tabs-scroll px-1">
          <button
            *ngFor="let tab of tabs"
            (click)="ongletActif = tab.id"
            [class]="'flex items-center gap-2 px-6 py-3.5 text-sm transition-all border-b-2 -mb-[2px] ' + (ongletActif === tab.id ? 'tab-active bg-emerald-600 text-white font-bold shadow-sm border-emerald-700' : 'tab-inactive text-slate-500 border-transparent hover:text-emerald-700 hover:bg-emerald-50')"
          >
            <img [src]="tab.icon" class="w-5 h-5" [alt]="tab.text">
            {{ tab.text }}
          </button>
        </div>

        <!-- Onglet 1: Vue d'ensemble -->
        <div *ngIf="ongletActif === 'overview'" class="space-y-8">
          <!-- Cartes de statistiques -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="stat-card border-l-4 border-emerald-600">
              <p class="stat-label">Total Ventes</p>
              <p class="stat-value text-emerald-700">{{ stats?.totalVentes || 0 }}</p>
              <p class="stat-hint">+12% ce mois</p>
            </div>

            <div class="stat-card border-l-4 border-blue-600">
              <p class="stat-label">Revenus</p>
              <p class="stat-value text-blue-700">{{ producteurService.formaterDevise(stats?.revenuTotal || 0) }}</p>
              <p class="stat-hint">Semaine dernière</p>
            </div>

            <div class="stat-card border-l-4 border-orange-600">
              <p class="stat-label">Commandes En Cours</p>
              <p class="stat-value text-orange-700">{{ stats?.commandesEnCours || 0 }}</p>
              <p class="stat-hint">À traiter</p>
            </div>

            <div class="stat-card border-l-4 border-purple-600">
              <p class="stat-label">Note Moyenne</p>
              <p class="stat-value text-purple-700 flex items-center gap-2">
                {{ stats?.noteMoyenne || 0 }}
                <img src="assets/icones/note.webp" class="w-10 h-10" alt="note">
              </p>
              <p class="stat-hint">Satisfaction client</p>
            </div>
          </div>

          <!-- Produits actifs -->
          <div class="section-card">
            <div class="flex justify-between items-center mb-6">
              <h2>Produits Actifs</h2>
              <button
                (click)="afficherAjoutProduit = true"
                class="flex items-center justify-center gap-2 w-40 cursor-pointer bg-gray-900 text-white py-3.5 rounded-2xl font-bold text-xs hover:bg-[#008a5d] transition-all transform active:scale-95 shadow-lg"
              >
                <span class="material-icons text-xl leading-none">add_circle</span>
                Ajouter Produit
              </button>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th class="px-6 py-3 text-left text-sm font-semibold text-slate-700">Produit</th>
                    <th class="px-6 py-3 text-left text-sm font-semibold text-slate-700">Catégorie</th>
                    <th class="px-6 py-3 text-center text-sm font-semibold text-slate-700">Stock</th>
                    <th class="px-6 py-3 text-center text-sm font-semibold text-slate-700">Ventes</th>
                    <th class="px-6 py-3 text-right text-sm font-semibold text-slate-700">Revenus</th>
                    <th class="px-6 py-3 text-center text-sm font-semibold text-slate-700">Statut</th>
                    <th class="px-6 py-3 text-center text-sm font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr *ngFor="let produit of produits" class="hover:bg-slate-50 transition-colors">
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-3">
                        <img [src]="produit.image" class="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-200" [alt]="produit.nom">
                        <div>
                          <p class="font-semibold text-slate-900">{{ produit.nom }}</p>
                          <p class="text-sm text-slate-500">{{ produit.prix | currency:'XAF' }}/{{ produit.unite }}</p>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4 text-slate-600">{{ produit.categorie }}</td>
                    <td class="px-6 py-4 text-center">
                      <span [class]="'inline-block px-3 py-1 rounded-full text-sm font-semibold ' + (produit.stock > 100 ? 'bg-emerald-100 text-emerald-800' : produit.stock > 50 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800')">
                        {{ produit.stock }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-center font-semibold text-slate-900">{{ produit.ventes }}</td>
                    <td class="px-6 py-4 text-right font-semibold text-emerald-700">{{ producteurService.formaterDevise(produit.revenus) }}</td>
                    <td class="px-6 py-4 text-center">
                      <span [class]="'inline-block px-3 py-1 rounded-full text-xs font-semibold ' + (produit.statut === 'Actif' ? 'bg-emerald-100 text-emerald-800' : produit.statut === 'Brouillon' ? 'bg-slate-100 text-slate-800' : 'bg-red-100 text-red-800')">
                        {{ produit.statut }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-center">
                      <button
                        (click)="editerProduit(produit)"
                        class="text-blue-600 hover:text-blue-800 mr-3 transition-colors"
                        title="Éditer"
                      >
                        <span class="material-icons text-xl leading-none">edit</span>
                      </button>
                      <button
                        (click)="supprimerProduit(produit.id)"
                        class="text-red-600 hover:text-red-800 transition-colors"
                        title="Supprimer"
                      >
                        <span class="material-icons text-xl leading-none">delete</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Onglet 2: Commandes -->
        <div *ngIf="ongletActif === 'commandes'" class="space-y-8">
          <div class="section-card">
            <h2 class="mb-6">Commandes</h2>

            <div class="space-y-4">
              <div *ngFor="let commande of commandes" class="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div class="flex justify-between items-start mb-3">
                  <div>
                    <p class="font-bold text-slate-900">{{ commande.numeroCommande }}</p>
                    <p class="text-sm text-slate-600">{{ commande.client }}</p>
                  </div>
                  <select
                    [value]="commande.statut"
                    (change)="mettreAJourCommande(commande.id, $event)"
                    [class]="'form-select font-bold text-sm !w-36 ' + getClasseStatutCommande(commande.statut)"
                  >
                    <option value="Nouvelle">Nouvelle</option>
                    <option value="Confirmée">Confirmée</option>
                    <option value="Préparée">Préparée</option>
                    <option value="Expédiée">Expédiée</option>
                    <option value="Livrée">Livrée</option>
                    <option value="Annulée">Annulée</option>
                  </select>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p class="text-slate-600">Montant</p>
                    <p class="font-bold text-slate-900">{{ producteurService.formaterDevise(commande.montant) }}</p>
                  </div>
                  <div>
                    <p class="text-slate-600">Articles</p>
                    <p class="font-bold text-slate-900">{{ commande.articles }} article(s)</p>
                  </div>
                  <div>
                    <p class="text-slate-600">Date Commande</p>
                    <p class="font-bold text-slate-900">{{ commande.dateCommande }}</p>
                  </div>
                  <div>
                    <p class="text-slate-600">Livraison</p>
                    <p class="font-bold text-slate-900">{{ commande.dateLivraison || '-' }}</p>
                  </div>
                </div>

                <p class="text-sm text-slate-600 mt-3 border-t border-slate-100 pt-3">📍 {{ commande.adresseLivraison }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Onglet 3: Performances -->
        <div *ngIf="ongletActif === 'performances'" class="space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Filtres -->
            <div class="section-card col-span-1 md:col-span-2">
              <h2 class="mb-4">Analytiques</h2>
              <div class="flex gap-4">
                <button
                  *ngFor="let p of periodes"
                  (click)="periodeLiveActive = p.id; chargerAnalytiques(p.id)"
                  [class]="'px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer shadow-sm ' + 
                    (periodeLiveActive === p.id 
                      ? '!bg-slate-900 !text-white shadow-md hover:!bg-[#008a5d]' 
                      : '!bg-[#f0f4f8] !text-[#475569] !border !border-[#e2e8f0] hover:!bg-[#e2e8f0] hover:!text-[#1e293b]')"
                >
                  {{ p.label }}
                </button>
              </div>
            </div>

            <!-- Graphique Ventes -->
            <div class="section-card">
              <h3 class="flex items-center gap-2 mb-4"><img src="assets/icones/vente.png" class="w-5 h-5" alt="graphique"> Ventes</h3>
              <div class="space-y-3">
                <div *ngFor="let p of analytiques?.periodes; let i = index; let last = last" class="flex items-center gap-2" [ngClass]="{'mb-0': last, 'mb-3': !last}">
                  <span class="text-sm text-slate-600 w-12">{{ p }}</span>
                  <div class="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                    <div
                      class="bg-gradient-to-r from-emerald-500 to-green-600 h-full flex items-center justify-end pr-2"
                      [style.width.%]="getPourcentageVente(analytiques?.ventes[i] || 0)"
                    >
                      <span *ngIf="(analytiques?.ventes[i] || 0) > 50" class="text-xs font-bold text-white">{{ analytiques?.ventes[i] }}</span>
                    </div>
                  </div>
                  <span class="text-sm font-bold text-slate-900 w-12">{{ analytiques?.ventes[i] }}</span>
                </div>
              </div>
            </div>

            <!-- Graphique Revenus -->
            <div class="section-card">
              <h3 class="flex items-center gap-2 mb-4"><img src="assets/icones/revenu.png" class="w-5 h-5" alt="graphique"> Revenus</h3>
              <div class="space-y-3">
                <div *ngFor="let p of analytiques?.periodes; let i = index; let last = last" class="flex items-center gap-2" [ngClass]="{'mb-0': last, 'mb-3': !last}">
                  <span class="text-sm text-slate-600 w-12">{{ p }}</span>
                  <div class="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                    <div
                      class="bg-gradient-to-r from-blue-500 to-blue-600 h-full"
                      [style.width.%]="getPourcentageRevenu(analytiques?.revenus[i] || 0)"
                    >
                    </div>
                  </div>
                  <span class="text-sm font-bold text-slate-900 w-20 text-right">{{ producteurService.formaterDevise(analytiques?.revenus[i] || 0) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Onglet 4: Profil -->
        <div *ngIf="ongletActif === 'profil'" class="space-y-8">
          <div class="section-card">
            <h2 class="mb-6">Mon Profil Producteur</h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="form-group">
                <label class="form-label">Nom de l'exploitation</label>
                <input
                  type="text"
                  [(ngModel)]="profilProducteur.nomExploitation"
                  class="form-input font-bold"
                >
              </div>

              <div class="form-group">
                <label class="form-label">Secteur d'activité</label>
                <input
                  type="text"
                  [(ngModel)]="profilProducteur.secteur"
                  class="form-input font-bold"
                >
              </div>

              <div class="form-group">
                <label class="form-label">Contact</label>
                <input
                  type="tel"
                  [(ngModel)]="profilProducteur.contact"
                  class="form-input font-bold"
                >
              </div>

              <div class="form-group">
                <label class="form-label">Email</label>
                <input
                  type="email"
                  [(ngModel)]="profilProducteur.email"
                  class="form-input font-bold"
                >
              </div>

              <div class="col-span-1 md:col-span-2 form-group">
                <label class="form-label">Localisation</label>
                <input
                  type="text"
                  [(ngModel)]="profilProducteur.localisation"
                  class="form-input font-bold"
                >
              </div>

              <div class="col-span-1 md:col-span-2 form-group">
                <label class="form-label">Description</label>
                <textarea
                  [(ngModel)]="profilProducteur.description"
                  rows="4"
                  class="form-textarea font-bold"
                ></textarea>
              </div>
            </div>

            <button
              (click)="sauvegarderProfil()"
              class="px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer mt-6 !bg-slate-900 !text-white shadow-md hover:!bg-[#008a5d]"
            >
              Sauvegarder les modifications
            </button>
          </div>
        </div>

        <!-- Modal d'ajout de produit -->
        <div *ngIf="afficherAjoutProduit" class="fixed inset-0 bg-slate-900 bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div class="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-xl my-auto max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-xl font-bold text-slate-900">{{ nouveauProduit.id ? 'Modifier le produit' : 'Ajouter un nouveau produit' }}</h2>
              <button (click)="afficherAjoutProduit = false" class="text-slate-400 hover:text-slate-600 transition-colors">
                <span class="material-icons">close</span>
              </button>
            </div>
            
            <form (ngSubmit)="sauvegarderNouveauProduit()" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="col-span-1 md:col-span-2 form-group mb-0">
                  <label class="form-label block mb-2 text-center">Images du produit (Max 10)</label>
                  <div class="flex flex-wrap justify-center gap-3">
                    
                    <!-- Liste des images ajoutées -->
                    <div *ngFor="let img of nouveauProduit.images; let i = index" class="relative w-24 h-24">
                      <img [src]="img" class="w-full h-full object-cover rounded-2xl border-2 border-slate-200 shadow-sm">
                      <button type="button" (click)="supprimerImage(i)" 
                              class="absolute -top-1.5 -right-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md border-2 border-white transition-all hover:scale-110 cursor-pointer z-10"
                              title="Supprimer l'image">
                        <span class="material-icons text-xs font-semibold leading-none">close</span>
                      </button>
                    </div>
                    
                    <!-- Bouton Ajouter -->
                    <div *ngIf="!nouveauProduit.images || nouveauProduit.images.length < 10" 
                         class="relative w-24 h-24 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-colors" 
                         (click)="fileInput.click()">
                      <div class="text-slate-400 hover:text-emerald-600 flex flex-col items-center transition-colors">
                        <span class="material-icons text-3xl">add_photo_alternate</span>
                        <span class="text-xs mt-1 font-semibold">Ajouter</span>
                      </div>
                    </div>
                    
                  </div>
                  <input type="file" #fileInput multiple (change)="onImagesSelected($event)" accept="image/*" class="hidden">
                  <p class="text-xs text-slate-500 text-center mt-3">Format accepté : JPG, PNG. {{nouveauProduit.images?.length || 0}}/10 images.</p>
                </div>
                
                <div class="form-group mb-0">
                  <label class="form-label">Nom du produit *</label>
                  <input type="text" [(ngModel)]="nouveauProduit.nom" name="nom" required class="form-input">
                </div>
                <div class="form-group mb-0">
                  <label class="form-label">Catégorie</label>
                  <select [(ngModel)]="nouveauProduit.categorie" name="categorie" class="form-select">
                    <option value="Fruits et Légumes">Fruits et Légumes</option>
                    <option value="Céréales">Céréales</option>
                    <option value="Tubercules">Tubercules</option>
                    <option value="Produits Transformés">Produits Transformés</option>
                  </select>
                </div>
                <div class="form-group mb-0">
                  <label class="form-label">Prix (XAF) *</label>
                  <input type="number" [(ngModel)]="nouveauProduit.prix" name="prix" required min="0" class="form-input">
                </div>
                <div class="form-group mb-0">
                  <label class="form-label">Unité</label>
                  <select [(ngModel)]="nouveauProduit.unite" name="unite" class="form-select">
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                    <option value="litre">litre</option>
                    <option value="unité">unité</option>
                    <option value="sac">sac</option>
                  </select>
                </div>
                <div class="form-group mb-0">
                  <label class="form-label">Stock Initial *</label>
                  <input type="number" [(ngModel)]="nouveauProduit.stock" name="stock" required min="0" class="form-input">
                </div>
                <div class="form-group mb-0">
                  <label class="form-label">Statut</label>
                  <select [(ngModel)]="nouveauProduit.statut" name="statut" class="form-select">
                    <option value="Actif">Actif</option>
                    <option value="Brouillon">Brouillon</option>
                  </select>
                </div>
                <div class="col-span-1 md:col-span-2 form-group mb-0">
                  <label class="form-label">Description</label>
                  <textarea [(ngModel)]="nouveauProduit.description" name="description" rows="3" class="form-textarea"></textarea>
                </div>
              </div>
              
              <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                <button type="button" (click)="afficherAjoutProduit = false" class="btn-action btn-ghost rounded-xl px-5 py-2.5">Annuler</button>
                <button type="submit" [disabled]="!nouveauProduit.nom || !nouveauProduit.prix || !nouveauProduit.stock" class="btn-action btn-primary rounded-xl px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed">
                  {{ nouveauProduit.id ? 'Enregistrer les modifications' : 'Créer le produit' }}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
      </div>
    </div>
  `,
  styles: [`
    .tabs-scroll {
      overflow-x: auto;
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .tabs-scroll::-webkit-scrollbar {
      display: none;
    }
    .tab-active {
      border-radius: 12px 12px 0 0 !important;
    }
    .tab-inactive {
      border-radius: 0 !important;
    }
  `]
})
export class ProducteurComponent implements OnInit {
  ongletActif: 'overview' | 'commandes' | 'performances' | 'profil' = 'overview';
  afficherAjoutProduit = false;
  periodeLiveActive: 'semaine' | 'mois' | 'annee' = 'mois';

  produits: any[] = [];
  commandes: any[] = [];
  stats: StatistiquesProducteur | null = null;
  analytiques: any = null;

  tabs: Array<{ id: 'overview' | 'commandes' | 'performances' | 'profil'; icon: string; text: string }> = [
    { id: 'overview', icon: 'assets/icones/vue-ensemble.png', text: 'Vue d\'ensemble' },
    { id: 'commandes', icon: 'assets/icones/commande.webp', text: 'Commandes' },
    { id: 'performances', icon: 'assets/icones/performance.png', text: 'Performances' },
    { id: 'profil', icon: 'assets/icones/default_user.webp', text: 'Profil' }
  ];

  periodes: Array<{ id: 'semaine' | 'mois' | 'annee'; label: string }> = [
    { id: 'semaine', label: 'Cette semaine' },
    { id: 'mois', label: 'Ce mois' },
    { id: 'annee', label: 'Cette année' }
  ];

  profilProducteur = {
    nomExploitation: 'Ferme Bio Verte',
    secteur: 'Agriculture Biologique',
    contact: '+237 6 12 34 56 78',
    email: 'producteur@agrima.com',
    localisation: 'Yaoundé, Cameroon',
    description: 'Producteur de légumes biologiques de qualité premium'
  };

  constructor(public producteurService: ProducteurService) { }

  ngOnInit(): void {
    this.chargerDonnees();
  }

  chargerDonnees(): void {
    this.producteurService.obtenirProduits().subscribe(produits => {
      this.produits = produits;
    });

    this.producteurService.obtenirCommandes().subscribe(commandes => {
      this.commandes = commandes;
    });

    this.producteurService.obtenirStatistiques().subscribe(stats => {
      this.stats = stats;
    });

    this.chargerAnalytiques(this.periodeLiveActive);
  }

  chargerAnalytiques(periode: 'semaine' | 'mois' | 'annee'): void {
    this.producteurService.obtenirAnalytiques(periode).subscribe(analytiques => {
      this.analytiques = analytiques;
    });
  }

  nouveauProduit: Partial<ProduitProducteur> = this.initialiserNouveauProduit();

  initialiserNouveauProduit(): Partial<ProduitProducteur> {
    return {
      nom: '',
      description: '',
      prix: null as any,
      categorie: 'Fruits et Légumes',
      stock: null as any,
      unite: 'kg',
      statut: 'Actif',
      ventes: 0,
      revenus: 0,
      note: 0,
      image: 'assets/images/default.png',
      images: []
    };
  }

  sauvegarderNouveauProduit(): void {
    if (!this.nouveauProduit.nom || this.nouveauProduit.prix === null || this.nouveauProduit.stock === null) return;

    if (this.nouveauProduit.id) {
      this.producteurService.mettreAJourProduit(this.nouveauProduit.id, this.nouveauProduit).subscribe({
        next: () => {
          this.chargerDonnees();
          this.nouveauProduit = this.initialiserNouveauProduit();
          this.afficherAjoutProduit = false;
          alert('Produit modifié avec succès !');
        },
        error: (err) => console.error('Erreur lors de la modification du produit', err)
      });
    } else {
      this.producteurService.creerProduit(this.nouveauProduit as ProduitProducteur).subscribe({
        next: () => {
          this.chargerDonnees();
          this.nouveauProduit = this.initialiserNouveauProduit();
          this.afficherAjoutProduit = false;
          alert('Produit ajouté avec succès !');
        },
        error: (err) => console.error('Erreur lors de l\'ajout du produit', err)
      });
    }
  }

  onImagesSelected(event: any): void {
    const files = event.target.files;
    if (files && files.length > 0) {
      const currentCount = this.nouveauProduit.images ? this.nouveauProduit.images.length : 0;
      let filesToProcess = Array.from(files).slice(0, 10 - currentCount) as File[];

      if (currentCount + files.length > 10) {
        alert('Vous ne pouvez ajouter que 10 images maximum. Seules les premières ont été conservées.');
      }

      filesToProcess.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          if (!this.nouveauProduit.images) {
            this.nouveauProduit.images = [];
          }
          this.nouveauProduit.images.push(e.target.result);
          if (this.nouveauProduit.image === 'assets/images/default.png') {
            this.nouveauProduit.image = e.target.result;
          }
        };
        reader.readAsDataURL(file);
      });
    }
    // Réinitialise l'input file pour permettre de resélectionner la même image
    event.target.value = '';
  }

  supprimerImage(index: number): void {
    if (this.nouveauProduit.images && this.nouveauProduit.images.length > index) {
      this.nouveauProduit.images.splice(index, 1);
      if (this.nouveauProduit.images.length > 0) {
        this.nouveauProduit.image = this.nouveauProduit.images[0];
      } else {
        this.nouveauProduit.image = 'assets/images/default.png';
      }
    }
  }

  editerProduit(produit: any): void {
    this.nouveauProduit = { ...produit };
    if (!this.nouveauProduit.images) {
      this.nouveauProduit.images = produit.image && produit.image !== 'assets/images/default.png' ? [produit.image] : [];
    }
    this.afficherAjoutProduit = true;
  }

  supprimerProduit(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.producteurService.supprimerProduit(id).subscribe(() => {
        this.chargerDonnees();
      });
    }
  }

  mettreAJourCommande(id: number, event: any): void {
    const nouveau_statut = event.target.value;
    this.producteurService.mettreAJourStatutCommande(id, nouveau_statut).subscribe(() => {
      this.chargerDonnees();
    });
  }

  getClasseStatutCommande(statut: string): string {
    const classes: { [key: string]: string } = {
      'Nouvelle': 'bg-blue-100 text-blue-800',
      'Confirmée': 'bg-green-100 text-green-800',
      'Préparée': 'bg-yellow-100 text-yellow-800',
      'Expédiée': 'bg-purple-100 text-purple-800',
      'Livrée': 'bg-emerald-100 text-emerald-800',
      'Annulée': 'bg-red-100 text-red-800'
    };
    return classes[statut] || 'bg-gray-100 text-gray-800';
  }

  getPourcentageVente(valeur: number): number {
    if (!this.analytiques || !this.analytiques.ventes || this.analytiques.ventes.length === 0) return 0;
    const max = Math.max(...this.analytiques.ventes, 1);
    return (valeur / max) * 100;
  }

  getPourcentageRevenu(valeur: number): number {
    if (!this.analytiques || !this.analytiques.revenus || this.analytiques.revenus.length === 0) return 0;
    const max = Math.max(...this.analytiques.revenus, 1);
    return (valeur / max) * 100;
  }

  sauvegarderProfil(): void {
    alert('Profil sauvegardé avec succès !');
    console.log('Profil sauvegardé:', this.profilProducteur);
  }
}
