import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProduitService } from '../../services/produit.service';
import { Produit } from '../../models/index';

@Component({
  selector: 'app-produits-vendeur',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-shell bg-slate-50 min-h-screen">
      <div class="page-container max-w-7xl mx-auto px-4 py-8">
        
        <!-- Breadcrumb & Back button -->
        <div class="flex items-center justify-between mb-8">
          <nav class="text-sm text-slate-500">
            <a [routerLink]="['/']" class="hover:text-emerald-600 transition-colors">Accueil</a> / 
            <a [routerLink]="['/catalogue']" class="hover:text-emerald-600 transition-colors">Catalogue</a> / 
            <span class="text-slate-800 font-semibold">{{ vendeurNom }}</span>
          </nav>
          <a [routerLink]="['/catalogue']" class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-emerald-600 transition-colors">
            ← Retour au catalogue
          </a>
        </div>

        <!-- Seller Profile Banner (Hero block) -->
        <div class="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm mb-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
          <div class="w-24 h-24 md:w-32 md:h-32 bg-transparent rounded-2xl overflow-hidden flex-shrink-0">
            <img [src]="vendeurDetails?.logo || 'assets/icones/default_user.webp'" 
                 [alt]="vendeurNom" 
                 class="w-full h-full object-cover">
          </div>
          
          <div class="flex-grow text-center md:text-left">
            <div class="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2 justify-center md:justify-start">
              <h1 class="text-2xl md:text-3xl font-black text-slate-900">{{ vendeurNom }}</h1>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 w-fit mx-auto md:mx-0 border border-emerald-100">
                <img src="assets/icones/protect.webp" class="w-3.5 h-3.5" alt="sécurisé">
                Vendeur Partenaire Vérifié
              </span>
            </div>

            <p class="text-slate-600 text-sm md:text-base mb-4 max-w-3xl leading-relaxed">
              {{ vendeurDetails?.description }}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-slate-500 pt-4 border-t border-slate-100">
              <div class="flex items-center justify-center md:justify-start gap-2">
                <img src="assets/icones/note.webp" class="w-4 h-4" alt="note">
                <span><strong>{{ vendeurDetails?.note }}/5</strong> ({{ vendeurDetails?.nombreEvaluations }} évaluations)</span>
              </div>
              <div class="flex items-center justify-center md:justify-start gap-2">
                <img src="assets/icones/livraison.webp" class="w-4 h-4" alt="localisation">
                <span>{{ vendeurDetails?.adresse }}</span>
              </div>
              <div class="flex items-center justify-center md:justify-start gap-2">
                <img src="assets/icones/phone.webp" class="w-4 h-4 opacity-50" alt="téléphone">
                <span>{{ vendeurDetails?.telephone }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Section -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          <!-- Filters & Search Sidebar -->
          <div class="lg:col-span-1">
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-28">
              <h3 class="font-black text-base text-slate-800 mb-4 flex items-center gap-2">
                <img src="assets/icones/chercher.webp" class="w-4 h-4" alt="recherche">
                Rechercher dans la boutique
              </h3>
              
              <!-- Search bar inside vendor products -->
              <div class="mb-4">
                <input 
                  type="text" 
                  [(ngModel)]="rechercheTerm"
                  placeholder="Rechercher un produit..."
                  (keyup)="filtrerProduits()"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-600 focus:bg-white focus:outline-none transition-all font-medium text-xs">
              </div>

              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">
                {{ produitsFiltres.length }} produit(s) trouvé(s)
              </div>

              <button (click)="reinitialiserRecherche()" class="w-full py-2.5 bg-slate-100 text-slate-600 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95">
                Réinitialiser les filtres
              </button>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="lg:col-span-3">
            <div *ngIf="produitsFiltres.length > 0; else emptyState" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <div *ngFor="let produit of produitsFiltres" 
                   class="bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                
                <!-- Product Image -->
                <div class="relative h-48 overflow-hidden bg-slate-50">
                  <img [src]="produit.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                  <div class="absolute top-3 left-3 flex flex-col gap-2">
                    <span *ngIf="produit.reduction" class="bg-red-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">
                      -{{ produit.reduction }}%
                    </span>
                    <span *ngIf="produit.estBio" class="bg-emerald-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">
                      BIO
                    </span>
                  </div>
                </div>
                
                <!-- Product Content -->
                <div class="p-5 flex flex-col flex-grow">
                  <div class="flex justify-between items-start mb-2">
                    <span class="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{{ produit.categorie }}</span>
                    <div class="flex items-center gap-1">
                      <img src="assets/icones/note.webp" class="w-3 h-3" alt="rating" />
                      <span class="text-xs font-bold text-slate-600">{{ produit.note }}</span>
                    </div>
                  </div>
                  
                  <h4 class="font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-1">{{ produit.nom }}</h4>
                  <p class="text-slate-500 text-xs mb-4 line-clamp-2 leading-relaxed flex-grow">{{ produit.description }}</p>
                  
                  <div class="flex items-end justify-between mb-4">
                    <div class="flex flex-col">
                      <span *ngIf="produit.prixOriginal" class="text-slate-400 line-through text-[10px] font-bold">{{ produit.prixOriginal | number }} FCFA</span>
                      <span class="text-lg font-black text-slate-900 leading-none">{{ produit.prix | number }} <span class="text-[10px]">FCFA</span></span>
                    </div>
                    <span class="text-[10px] font-bold text-slate-400">{{ produit.unite || 'kg' }}</span>
                  </div>

                  <button [routerLink]="['/produit', produit.id]" 
                          class="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:bg-emerald-600 transition-all transform active:scale-95 shadow-md">
                    Voir les détails
                  </button>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <ng-template #emptyState>
              <div class="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
                <img src="assets/icones/chercher.webp" class="w-16 h-16 mb-4 opacity-30" alt="vide">
                <h3 class="text-lg font-bold text-slate-800 mb-2">Aucun produit trouvé</h3>
                <p class="text-slate-500 text-sm max-w-md mb-6">Nous n'avons trouvé aucun produit correspondant à vos critères de recherche dans cette boutique.</p>
                <button (click)="reinitialiserRecherche()" class="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-emerald-600 transition-colors">
                  Réinitialiser la recherche
                </button>
              </div>
            </ng-template>
          </div>

        </div>

      </div>
    </div>
  `,
  styles: [`
    .line-clamp-1 {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class ProduitsVendeurComponent implements OnInit {
  vendeurNom = '';
  vendeurDetails: any = null;
  tousProduits: Produit[] = [];
  produitsFiltres: Produit[] = [];
  rechercheTerm = '';

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.vendeurNom = params['nom'] || '';
      if (this.vendeurNom) {
        // Fetch seller metadata details
        this.produitService.obtenirVendeurParNom(this.vendeurNom).subscribe(details => {
          this.vendeurDetails = details;
        });

        // Fetch products by this seller
        this.produitService.obtenirProduitsParVendeur(this.vendeurNom).subscribe(produits => {
          this.tousProduits = produits;
          this.produitsFiltres = produits;
        });
      }
    });
  }

  filtrerProduits(): void {
    if (!this.rechercheTerm.trim()) {
      this.produitsFiltres = [...this.tousProduits];
      return;
    }

    const term = this.rechercheTerm.toLowerCase();
    this.produitsFiltres = this.tousProduits.filter(p =>
      p.nom.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.categorie.toLowerCase().includes(term)
    );
  }

  reinitialiserRecherche(): void {
    this.rechercheTerm = '';
    this.produitsFiltres = [...this.tousProduits];
  }
}
