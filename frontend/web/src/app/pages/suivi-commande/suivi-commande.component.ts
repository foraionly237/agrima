import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommandeService } from '../../services/commande.service';
import { Commande } from '../../models';

declare var L: any;

@Component({
  selector: 'app-suivi-commande',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-12 px-4 font-outfit">
      <div class="w-full">
        <!-- Message de succès de paiement premium -->
        <div *ngIf="paiementSucces" class="mb-8 p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-3xl shadow-xl flex items-center gap-4 animate-slideDown relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="font-black text-lg">Paiement Validé avec Succès !</h3>
            <p class="text-white/95 text-sm font-medium">Votre paiement par portefeuille électronique a bien été débité. La commande a été créée avec succès et est en attente de préparation !</p>
          </div>
          <button (click)="paiementSucces = false" class="text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>

        <h1 class="text-3xl font-extrabold text-gray-900 mb-8">Suivi de Commande</h1>

        <!-- Recherche -->
        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
          <h2 class="text-lg font-bold text-gray-900 mb-4">Suivre une commande</h2>
          <div class="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <div class="relative flex-1 max-w-xl">
              <input 
                type="text" 
                [(ngModel)]="rechercheQuery"
                placeholder="Numéro de commande ou nom du produit..."
                class="w-full pl-12 pr-10 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-[#008a5d] shadow-sm transition-all text-sm font-medium"
              />
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button 
                *ngIf="rechercheQuery" 
                (click)="retournerALaListe()" 
                class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
            <button 
              (click)="onRechercher()"
              class="bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-[#008a5d] hover:shadow-emerald-500/10 hover:shadow-lg transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-2"
            >
              Rechercher
            </button>
          </div>
        </div>

        <!-- Bouton retour si commande sélectionnée -->
        <div *ngIf="commandeSelectionnee" class="mb-6 animate-fadeIn">
          <button 
            (click)="retournerALaListe()" 
            class="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-bold text-sm bg-white border border-gray-200 px-5 py-3 rounded-2xl shadow-sm hover:shadow-md active:scale-95 transform transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour à la liste des commandes
          </button>
        </div>

        <!-- Commande trouvée -->
        <div *ngIf="commandeSelectionnee" class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <!-- Left: Status + Timeline -->
            <div class="lg:col-span-3">
              <div class="mb-4">
                <h2 class="text-xl font-bold text-gray-900">Commande #{{ commandeSelectionnee.numero }}</h2>
                <p class="text-gray-600 text-xs font-semibold mt-1">{{ commandeSelectionnee.dateCommande | date: 'long' }}</p>
              </div>
              <div class="mb-6">
                <span [class]="'px-4 py-2 rounded-xl text-xs font-bold border ' + getStatusStyles(commandeSelectionnee.statut)">
                  {{ commandeSelectionnee.statut }}
                </span>
              </div>

              <h3 class="text-lg font-bold text-gray-900 mb-4">Statut de la commande</h3>
              <div class="space-y-4">
                <div *ngFor="let etape of etapesCommande; let i = index" class="flex gap-4">
                  <div class="flex flex-col items-center">
                    <div [class]="'w-8 h-8 rounded-full flex items-center justify-center font-semibold text-white transition-colors duration-500 ' + (isEtapeCompletee(etape) ? 'bg-green-500 shadow-md shadow-green-500/20' : 'bg-gray-300')">
                      <span *ngIf="isEtapeCompletee(etape)">✓</span>
                      <span *ngIf="!isEtapeCompletee(etape)">{{ i + 1 }}</span>
                    </div>
                    <div *ngIf="i < etapesCommande.length - 1" 
                         [class]="'w-[2px] h-10 mt-2 transition-colors duration-500 ' + (isEtapeCompletee(etapesCommande[i + 1]) ? 'bg-green-500' : 'bg-gray-300')"></div>
                  </div>
                  <div class="pt-1">
                    <h4 class="font-semibold text-gray-900 text-sm">{{ etape.nom }}</h4>
                    <p class="text-xs text-gray-500">{{ etape.date | date: 'short' }}</p>
                    <p class="text-xs text-gray-400 mt-0.5 leading-relaxed">{{ etape.description }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Center: Carte interactive OpenStreetMap (Leaflet) -->
            <div class="lg:col-span-6">
              <h3 class="text-lg font-bold text-gray-900 mb-4">Suivi en temps réel</h3>
              <div class="bg-gray-50 rounded-3xl p-4 border border-gray-100">
                <div class="relative h-96 bg-white rounded-2xl overflow-hidden border border-gray-200">
                  
                  <!-- Map container (Leaflet / OpenStreetMap) -->
                  <div #mapContainer class="absolute inset-0" style="width: 100%; height: 100%; min-height: 384px;"></div>

                  <!-- Overlay d'infos flottant sur la carte -->
                  <div class="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-xl border border-gray-100 text-sm max-w-xs z-10">
                    <div class="font-extrabold text-gray-900">{{ livreurInfo.nom }}</div>
                    <div class="text-gray-500 font-medium text-xs">{{ livreurInfo.telephone }}</div>
                    <div class="text-[#008a5d] font-black flex items-center gap-1.5 mt-1">
                      <span class="w-2 h-2 rounded-full bg-[#008a5d] animate-pulse"></span>
                      {{ livreurInfo.statut }}
                    </div>
                  </div>

                  <div class="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-xl border border-gray-100 text-sm z-10">
                    <div class="text-gray-400 font-bold uppercase text-[9px]">Destination</div>
                    <div class="font-black text-gray-800">{{ commandeSelectionnee.adresseLivraison.split(',')[0] }}</div>
                  </div>

                  <div class="absolute bottom-2 left-2 flex gap-2 z-10">
                    <button (click)="centrerCarte()" class="bg-white hover:bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-bold shadow transition-all active:scale-95">Centrer</button>
                    <button (click)="rafraichirPosition()" class="bg-white hover:bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-bold shadow transition-all active:scale-95">Recadrer</button>
                  </div>
                </div>

                <div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div class="bg-blue-50/50 border border-blue-100 p-3 rounded-2xl">
                    <div class="font-semibold text-blue-800 text-xs">Distance restante</div>
                    <div class="text-blue-700 font-black text-base mt-0.5">{{ distanceRestante }} km</div>
                  </div>
                  <div class="bg-emerald-50/50 border border-emerald-100 p-3 rounded-2xl">
                    <div class="font-semibold text-emerald-800 text-xs">Temps estimé</div>
                    <div class="text-emerald-700 font-black text-base mt-0.5">{{ tempsEstime }}</div>
                  </div>
                  <div class="bg-orange-50/50 border border-orange-100 p-3 rounded-2xl">
                    <div class="font-semibold text-orange-800 text-xs">Vitesse moyenne</div>
                    <div class="text-orange-700 font-black text-base mt-0.5">{{ vitesseMoyenne }} km/h</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Livraison, Paiement, Articles, Actions -->
            <div class="lg:col-span-3 space-y-4">
              <div class="border border-gray-100 rounded-2xl p-4 bg-gray-50/50">
                <h3 class="font-bold text-gray-900 mb-2 text-sm">Livraison</h3>
                <p class="text-gray-600 text-xs font-medium leading-relaxed">{{ commandeSelectionnee.adresseLivraison }}</p>
                <p class="text-gray-500 text-xs mt-2 font-medium">Mode: <span class="font-bold text-gray-800">{{ commandeSelectionnee.modeLivraison }}</span></p>
              </div>

              <div class="border border-gray-100 rounded-2xl p-4 bg-gray-50/50">
                <h3 class="font-bold text-gray-900 mb-2 text-sm">Paiement</h3>
                <div class="flex justify-between items-center text-xs font-medium text-gray-600">
                  <span>Articles</span>
                  <span class="font-bold text-gray-800">{{ (commandeSelectionnee.montantTotal - commandeSelectionnee.fraisLivraison) | number:'1.0-0' }} FCFA</span>
                </div>
                <div class="flex justify-between items-center text-xs font-medium text-gray-600 mt-1.5">
                  <span>Frais livraison</span>
                  <span class="font-bold text-gray-800">{{ commandeSelectionnee.fraisLivraison | number:'1.0-0' }} FCFA</span>
                </div>
                <div class="border-t border-dashed border-gray-200 mt-3 pt-3 flex justify-between items-center text-sm font-bold text-gray-900">
                  <span>Total</span>
                  <span class="text-[#008a5d] text-base font-black">{{ commandeSelectionnee.montantTotal | number:'1.0-0' }} FCFA</span>
                </div>
              </div>

              <div class="border border-gray-100 rounded-2xl p-4 bg-gray-50/50">
                <h3 class="font-bold text-gray-900 mb-3 text-sm">Produits commandés</h3>
                <div class="space-y-3">
                  <div *ngFor="let article of commandeSelectionnee.articles" class="flex justify-between items-center p-2 bg-white rounded-xl border border-gray-100">
                    <div class="flex items-center gap-3">
                      <img [src]="article.image" class="w-10 h-10 object-cover rounded-lg border border-gray-100" alt="{{article.nom}}">
                      <div>
                        <h4 class="font-bold text-gray-900 text-xs">{{ article.nom }}</h4>
                        <p class="text-[10px] text-gray-500 font-semibold">Qté: {{ article.quantite }} × {{ article.prix | number:'1.0-0' }} FCFA</p>
                      </div>
                    </div>
                    <span class="font-bold text-xs text-emerald-600">{{ (article.prix * article.quantite) | number:'1.0-0' }} FCFA</span>
                  </div>
                </div>
              </div>

              <div class="flex flex-col gap-3">
                <button class="w-full h-12 flex items-center justify-center border-2 border-gray-900 bg-gray-900 text-white px-6 rounded-2xl font-bold hover:bg-[#008a5d] hover:border-[#008a5d] hover:text-white transition-all duration-300 transform active:scale-98 shadow-md text-sm">
                  <img src="assets/icones/whatsapp.webp" alt="Whatsapp" class="w-5 h-5 mr-2 object-contain">
                  Contacter le support
                </button>
                <button class="w-full h-12 flex items-center justify-center border-2 border-alibaba-red text-alibaba-red bg-transparent px-6 rounded-2xl font-bold hover:bg-alibaba-red hover:text-white transition-all duration-300 transform active:scale-98 shadow-md text-sm">
                  Relancer la livraison
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Pas de commande trouvée -->
        <div *ngIf="rechercheQuery && !commandeSelectionnee && getCommandesFiltrees().length === 0" class="bg-white border border-gray-100 rounded-3xl p-8 text-center max-w-lg mx-auto shadow-xl my-8 animate-fadeIn">
          <div class="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
            🔍
          </div>
          <h3 class="text-lg font-extrabold text-gray-900 mb-2">Aucune commande trouvée</h3>
          <p class="text-gray-500 text-sm mb-6 font-medium leading-relaxed">Nous n'avons trouvé aucune commande correspondant à votre recherche. Essayez de saisir un autre numéro de commande ou nom de produit.</p>
          <button (click)="retournerALaListe()" class="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-2xl font-bold transition-all transform active:scale-95 shadow-md">
            Réinitialiser la recherche
          </button>
        </div>

        <!-- Liste des commandes -->
        <div *ngIf="!commandeSelectionnee && getCommandesFiltrees().length > 0" class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-extrabold text-gray-900">
              <span *ngIf="!rechercheQuery">Vos dernières commandes</span>
              <span *ngIf="rechercheQuery">Résultats de la recherche ({{ getCommandesFiltrees().length }})</span>
            </h2>
            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              {{ getCommandesFiltrees().length }} commande(s)
            </span>
          </div>

          <div class="space-y-4">
            <div *ngFor="let commande of getCommandesFiltrees()" 
                 class="group bg-white border border-gray-100 rounded-3xl p-5 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4" 
                 (click)="onSelectionnerCommande(commande)">
              
              <!-- Left section: Order main details & Products preview -->
              <div class="flex-1 space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center font-extrabold text-sm group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-inner">
                    📦
                  </div>
                  <div>
                    <h3 class="font-black text-gray-900 text-lg group-hover:text-[#008a5d] transition-colors">
                      Commande #{{ commande.numero }}
                    </h3>
                    <p class="text-xs font-semibold text-gray-400">
                      {{ commande.dateCommande | date: 'longDate' }} à {{ commande.dateCommande | date: 'shortTime' }}
                    </p>
                  </div>
                </div>

                <!-- Products list in this order -->
                <div class="flex flex-wrap gap-2 pt-1">
                  <div *ngFor="let article of commande.articles" 
                       class="flex items-center gap-2 bg-gray-50 border border-gray-100 hover:border-emerald-200/50 hover:bg-emerald-50/20 px-3 py-1.5 rounded-2xl transition-all duration-200">
                    <img [src]="article.image" 
                         class="w-8 h-8 object-cover rounded-xl border border-white shadow-sm" 
                         alt="{{article.nom}}">
                    <div class="flex flex-col">
                      <span class="text-xs font-bold text-gray-700">{{ article.nom }}</span>
                      <span class="text-[10px] text-gray-500 font-semibold">Qté: {{ article.quantite }} × {{ article.prix | number:'1.0-0' }} FCFA</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right section: Price & Status & Action Button -->
              <div class="flex flex-row md:flex-col justify-between items-center md:items-end gap-3 pt-3 md:pt-0 border-t border-dashed border-gray-100 md:border-t-0 md:pl-4">
                <div class="text-left md:text-right">
                  <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Total de la commande</p>
                  <p class="font-black text-xl text-emerald-600">
                    {{ commande.montantTotal | number:'1.0-0' }} <span class="text-sm font-semibold">FCFA</span>
                  </p>
                </div>
                <div class="flex items-center gap-2">
                  <span [class]="'text-xs font-bold px-3 py-1.5 rounded-xl border ' + getStatusStyles(commande.statut)">
                    {{ commande.statut }}
                  </span>
                  <div class="w-8 h-8 bg-gray-50 text-gray-600 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-emerald-50 hover:text-[#008a5d]">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <!-- Liste vide si aucune commande du tout -->
        <div *ngIf="!commandeSelectionnee && dernieresCommandes.length === 0" class="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
          <div class="w-16 h-16 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
            📭
          </div>
          <h3 class="text-lg font-bold text-gray-900 mb-1">Aucune commande</h3>
          <p class="text-gray-500 text-sm font-medium">Vous n'avez pas encore effectué de commande sur la plateforme.</p>
        </div>
      </div>
    </div>
  `
})
export class SuiviCommandeComponent implements OnInit {
  numeroCommande = '';
  rechercheQuery = '';
  commandeSelectionnee: Commande | null = null;
  dernieresCommandes: Commande[] = [];
  paiementSucces = false;

  // Données et instances de suivi réel
  map!: any;
  livreurMarker!: any;
  destinationMarker!: any;
  coordsDestination: [number, number] = [9.7679, 4.0503]; // [longitude, latitude] de Douala par défaut
  coordsLivreur: [number, number] = [9.7479, 4.0603];      // [longitude, latitude]

  livreurInfo = {
    nom: 'Ahmed Diallo',
    telephone: '+237 655 147 477',
    statut: 'En route'
  };
  distanceRestante = 2.3;
  tempsEstime = '15 min';
  vitesseMoyenne = 45;

  private intervalId: any;

  etapesCommande = [
    { nom: 'Commande reçue', date: new Date(), description: 'Votre commande a été enregistrée' },
    { nom: 'Confirmée', date: new Date(Date.now() + 86400000), description: 'Paiement confirmé' },
    { nom: 'En préparation', date: new Date(Date.now() + 172800000), description: 'Emballage en cours' },
    { nom: 'Expédiée', date: new Date(Date.now() + 259200000), description: 'Remis au transporteur' },
    { nom: 'Livrée', date: new Date(Date.now() + 432000000), description: 'Remise au destinataire' }
  ];

  // Observer dynamiquement le rendu de la carte une fois le DOM disponible
  private _mapContainer!: ElementRef;
  @ViewChild('mapContainer') set mapContainer(content: ElementRef) {
    if (content) {
      this._mapContainer = content;
      // Laisser le temps à Angular de finaliser le rendu structurel
      setTimeout(() => {
        this.initialiserCarteLeaflet(content);
      }, 0);
    }
  }

  constructor(
    private commandeService: CommandeService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.chargerDernieresCommandes();

    this.route.queryParams.subscribe(params => {
      const num = params['numero'];
      const paye = params['paye'];

      if (paye === 'true') {
        this.paiementSucces = true;
        setTimeout(() => {
          this.paiementSucces = false;
        }, 5000);
      }

      if (num) {
        this.numeroCommande = num;
        this.rechercheQuery = num;
        this.onRechercher();
      }
    });
  }

  chargerDernieresCommandes(): void {
    const mockCommandes: Commande[] = [
      {
        id: 1,
        numero: 'AGR001',
        dateCommande: new Date(Date.now() - 86400000),
        statut: 'Expédiée',
        montantTotal: 25000,
        fraisLivraison: 1500,
        adresseLivraison: '123 Rue de la Paix, Yaoundé, Cameroun',
        modeLivraison: 'Express 24h',
        clientId: 101,
        producteurId: 201,
        articles: [
          { id: 1, produitId: 1, nom: 'Tomates Bio', prix: 1500, quantite: 5, image: 'assets/images/tomates.webp' },
          { id: 2, produitId: 2, nom: 'Bananes Plantain', prix: 2000, quantite: 3, image: 'assets/images/bananes.webp' }
        ]
      },
      {
        id: 2,
        numero: 'AGR002',
        dateCommande: new Date(Date.now() - 172800000),
        statut: 'Livrée',
        montantTotal: 18500,
        fraisLivraison: 1000,
        adresseLivraison: '456 Avenue des Commerçants, Douala, Cameroun',
        modeLivraison: 'Standard',
        clientId: 102,
        producteurId: 202,
        articles: [
          { id: 3, produitId: 3, nom: 'Mangues Fraîches', prix: 3000, quantite: 4, image: 'assets/images/mangues.webp' }
        ]
      },
      {
        id: 3,
        numero: 'AGR003',
        dateCommande: new Date(Date.now() - 259200000),
        statut: 'Confirmée',
        montantTotal: 32000,
        fraisLivraison: 2000,
        adresseLivraison: '789 Boulevard de la Liberté, Bafoussam, Cameroun',
        modeLivraison: 'Express 24h',
        clientId: 103,
        producteurId: 203,
        articles: [
          { id: 4, produitId: 4, nom: 'Avocats Hass', prix: 2500, quantite: 6, image: 'assets/images/avocats.webp' },
          { id: 5, produitId: 5, nom: 'Papayes', prix: 1800, quantite: 4, image: 'assets/images/papayes.webp' }
        ]
      }
    ];

    this.commandeService.getCommandes().subscribe({
      next: (commandes: Commande[]) => {
        const all = [...commandes, ...mockCommandes];
        const unique = all.filter((c, index, self) =>
          self.findIndex(t => t.numero === c.numero) === index
        );
        this.dernieresCommandes = unique.sort((a, b) => b.dateCommande.getTime() - a.dateCommande.getTime());
      }
    });
  }

  onRechercher(): void {
    const query = this.rechercheQuery.trim().toLowerCase();
    if (!query) return;

    const trouve = this.dernieresCommandes.find(c => 
      c.numero.toLowerCase() === query || 
      c.articles.some(art => art.nom.toLowerCase().includes(query))
    );

    if (trouve) {
      this.onSelectionnerCommande(trouve);
    } else {
      this.commandeSelectionnee = null;
      this.numeroCommande = query;
    }
  }

  onSelectionnerCommande(commande: Commande): void {
    this.commandeSelectionnee = commande;
    this.numeroCommande = commande.numero;
    this.rechercheQuery = commande.numero;
  }

  getCommandesFiltrees(): Commande[] {
    const query = this.rechercheQuery.trim().toLowerCase();
    if (!query) {
      return this.dernieresCommandes;
    }
    return this.dernieresCommandes.filter(c => 
      c.numero.toLowerCase().includes(query) ||
      c.articles.some(art => art.nom.toLowerCase().includes(query))
    );
  }

  retournerALaListe(): void {
    this.commandeSelectionnee = null;
    this.numeroCommande = '';
    this.rechercheQuery = '';
  }

  isEtapeCompletee(etape: any): boolean {
    if (!this.commandeSelectionnee) return false;

    const index = this.etapesCommande.indexOf(etape);
    const statut = this.commandeSelectionnee.statut;

    switch (index) {
      case 0:
        return statut !== 'Annulée';
      case 1:
        return statut !== 'En attente de paiement' && statut !== 'Annulée';
      case 2:
        return statut === 'Confirmée' || statut === 'Expédiée' || statut === 'Livrée';
      case 3:
        return statut === 'Expédiée' || statut === 'Livrée';
      case 4:
        return statut === 'Livrée';
      default:
        return false;
    }
  }

  // Dictionnaire des coordonnées [longitude, latitude] des principales villes camerounaises
  private villesCameroun: { [key: string]: [number, number] } = {
    'douala':     [9.7679, 4.0503],
    'yaoundé':    [11.5021, 3.8480],
    'yaounde':    [11.5021, 3.8480],
    'maroua':     [14.3159, 10.5956],
    'garoua':     [13.3972, 9.3014],
    'bamenda':    [10.1591, 5.9631],
    'bafoussam':  [10.4167, 5.4833],
    'ngaoundéré': [13.5847, 7.3217],
    'ngaoundere': [13.5847, 7.3217],
    'bertoua':    [13.6847, 4.5773],
    'ebolowa':    [11.1509, 2.9000],
    'kribi':      [9.9076, 2.9390],
    'limbe':      [9.2149, 4.0241],
    'buea':       [9.2410, 4.1555],
    'kumba':      [9.4475, 4.6363],
    'edéa':       [10.1333, 3.8000],
    'edea':       [10.1333, 3.8000],
    'nkongsamba':  [9.9333, 4.9500],
    'dschang':    [10.0667, 5.4500],
    'foumban':    [10.9000, 5.7167],
    'loum':       [9.7333, 4.7167],
    'mbalmayo':   [11.5000, 3.5167],
    'kumbo':      [10.6833, 6.2000],
    'tiko':       [9.3667, 4.0750],
    'meiganga':   [14.2833, 6.5167],
    'sangmélima': [11.9833, 2.9333],
    'sangmelima': [11.9833, 2.9333],
    'mokolo':     [13.8000, 10.7333],
    'kousseri':   [15.0333, 12.0833],
    'guider':     [13.9500, 9.9333],
    'wum':        [10.0667, 6.3833],
    'nanga-eboko': [12.3667, 4.6833],
    'obala':      [11.5333, 4.1667],
    'mbouda':     [10.2500, 5.6333],
    'tibati':     [12.6333, 6.4667],
    'banyo':      [11.8167, 6.7500],
    'bafang':     [10.1667, 5.1500],
    'yokadouma':  [15.0500, 3.5167],
    'mora':       [14.1500, 11.0500],
    'touboro':    [15.3667, 7.7833],
  };

  // Obtenir les coordonnées géographiques en fonction de la ville camerounaise détectée dans l'adresse
  getCoordsPourAdresse(adresse: string): [number, number] {
    const clean = (adresse || '').toLowerCase();
    for (const ville of Object.keys(this.villesCameroun)) {
      if (clean.includes(ville)) {
        return this.villesCameroun[ville];
      }
    }
    // Douala par défaut si aucune ville n'est reconnue
    return [9.7679, 4.0503];
  }

  // Convertir [longitude, latitude] en [latitude, longitude] pour Leaflet
  private toLatLgn(coords: [number, number]): [number, number] {
    return [coords[1], coords[0]];
  }

  // Résoudre l'adresse saisie par le client en coordonnées géographiques réelles via Nominatim (OpenStreetMap)
  geocoderAdresse(adresse: string): Promise<[number, number]> {
    let query = adresse;
    if (!query.toLowerCase().includes('cameroun')) {
      query += ', Cameroun';
    }

    const appelerAPI = (q: string): Promise<[number, number] | null> => {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
      return fetch(url, {
        headers: {
          'Accept-Language': 'fr'
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          const lat = parseFloat(data[0].lat);
          const lon = parseFloat(data[0].lon);
          console.log(`📍 Géocodage réussi pour "${q}" → [${lat}, ${lon}]`);
          return [lon, lat] as [number, number];
        }
        console.warn(`⚠️ Géocodage : aucun résultat pour "${q}"`);
        return null;
      })
      .catch(err => {
        console.error(`❌ Erreur géocodage pour "${q}" :`, err);
        return null;
      });
    };

    // Tenter avec l'adresse complète
    return appelerAPI(query).then(coords => {
      if (coords) return coords;

      // Fallback : essayer avec uniquement la ville et le pays si l'adresse complète est introuvable
      const parts = adresse.split(',');
      if (parts.length > 1) {
        const fallbackQuery = parts.slice(-2).join(',').trim();
        return appelerAPI(fallbackQuery).then(fallbackCoords => {
          if (fallbackCoords) return fallbackCoords;
          return this.getCoordsPourAdresse(adresse);
        });
      }

      return this.getCoordsPourAdresse(adresse);
    });
  }

  initialiserCarteLeaflet(container: ElementRef): void {
    if (!this.commandeSelectionnee) return;

    const adresse = this.commandeSelectionnee.adresseLivraison;

    // Déterminer la destination correspondante à l'adresse (fallback ville par défaut)
    this.coordsDestination = this.getCoordsPourAdresse(adresse);

    // Initialiser le livreur légèrement décalé (début de livraison)
    this.coordsLivreur = [
      this.coordsDestination[0] - 0.015,
      this.coordsDestination[1] + 0.01
    ];

    this.distanceRestante = 2.3;
    this.tempsEstime = '15 min';
    this.vitesseMoyenne = 45;
    this.livreurInfo.statut = 'En route';

    try {
      if (typeof L === 'undefined') {
        console.warn('Leaflet (L) n\'est pas défini globalement.');
        return;
      }

      // Détruire l'ancienne instance si présente pour éviter les fuites de mémoire
      if (this.map) {
        this.map.remove();
      }

      // Créer la carte avec Leaflet
      this.map = L.map(container.nativeElement, {
        zoomControl: false
      }).setView(this.toLatLgn(this.coordsLivreur), 13);

      // Ajouter la couche de tuiles CartoDB Voyager (élégante et rapide, sans clé API requis)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(this.map);

      // Ajouter le contrôle de zoom en haut à droite
      L.control.zoom({
        position: 'topright'
      }).addTo(this.map);

      // Invalider la taille de la carte pour s'assurer que le rendu est correct
      this.map.whenReady(() => {
        setTimeout(() => {
          if (this.map) {
            this.map.invalidateSize();
          }
        }, 100);
      });

      // 1. Marqueur Premium pour le Domicile du Client (Destination)
      const homeIcon = L.divIcon({
        html: `
          <div class="relative flex items-center justify-center">
            <span class="absolute inline-flex h-10 w-10 rounded-full bg-emerald-400 opacity-20 animate-ping"></span>
            <div class="relative w-8 h-8 rounded-full bg-emerald-500 border-2 border-white shadow-xl flex items-center justify-center text-white text-sm" style="line-height: 28px; text-align: center;">🏠</div>
          </div>`,
        className: 'custom-div-icon',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      this.destinationMarker = L.marker(this.toLatLgn(this.coordsDestination), { icon: homeIcon })
        .addTo(this.map);

      // 2. Marqueur Premium pour le Livreur (Moto en déplacement)
      const livreurIcon = L.divIcon({
        html: `
          <div class="relative flex items-center justify-center">
            <span class="absolute inline-flex h-10 w-10 rounded-full bg-amber-400 opacity-30 animate-pulse"></span>
            <div class="relative w-8 h-8 rounded-full bg-amber-500 border-2 border-white shadow-xl flex items-center justify-center text-white text-sm" style="line-height: 28px; text-align: center;">🛵</div>
          </div>`,
        className: 'custom-div-icon',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      this.livreurMarker = L.marker(this.toLatLgn(this.coordsLivreur), { icon: livreurIcon })
        .addTo(this.map);

      // Ajuster instantanément le zoom de la caméra pour englober les deux points
      this.ajusterCamera();

      // Enclencher le suivi du mouvement réel/simulé
      this.demarrerSuiviLivreur();

      // Résoudre la vraie adresse en arrière-plan
      this.geocoderAdresse(adresse).then(coords => {
        if (!this.map) return;
        this.coordsDestination = coords;
        this.coordsLivreur = [
          coords[0] - 0.015,
          coords[1] + 0.01
        ];

        // Mettre à jour la position des marqueurs en direct
        if (this.destinationMarker) {
          this.destinationMarker.setLatLng(this.toLatLgn(this.coordsDestination));
        }
        if (this.livreurMarker) {
          this.livreurMarker.setLatLng(this.toLatLgn(this.coordsLivreur));
        }

        // Recadrer et relancer le mouvement du livreur
        this.ajusterCamera();
        this.demarrerSuiviLivreur();
      });

    } catch (e) {
      console.error('Erreur Leaflet JS init :', e);
    }
  }

  ajusterCamera(): void {
    if (!this.map) return;

    try {
      const bounds = L.latLngBounds([
        this.toLatLgn(this.coordsDestination),
        this.toLatLgn(this.coordsLivreur)
      ]);

      this.map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 15,
        animate: true,
        duration: 1.5
      });
    } catch (e) {
      console.warn('Erreur caméra bounds Leaflet :', e);
    }
  }

  demarrerSuiviLivreur(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.intervalId = setInterval(() => {
      if (!this.commandeSelectionnee) return;

      const statut = this.commandeSelectionnee.statut;

      // Le livreur ne démarre son transit que si la commande est en cours de livraison
      if (statut !== 'Expédiée' && statut !== 'Livrée') {
        this.livreurInfo.statut = 'En préparation chez le producteur';
        this.tempsEstime = '--';
        this.distanceRestante = 0;
        return;
      }

      this.livreurInfo.statut = 'En route';

      // Vecteur de rapprochement progressif (8% de distance résiduelle à chaque pas)
      const dx = (this.coordsDestination[0] - this.coordsLivreur[0]) * 0.08;
      const dy = (this.coordsDestination[1] - this.coordsLivreur[1]) * 0.08;

      if (Math.abs(dx) > 0.0001 || Math.abs(dy) > 0.0001) {
        this.coordsLivreur = [
          this.coordsLivreur[0] + dx,
          this.coordsLivreur[1] + dy
        ];

        // Déplacement physique et fluide du curseur Leaflet
        if (this.livreurMarker) {
          this.livreurMarker.setLatLng(this.toLatLgn(this.coordsLivreur));
        }

        // Décroissance réaliste de la distance
        this.distanceRestante = parseFloat(Math.max(0, this.distanceRestante - 0.15).toFixed(2));

        // Calcul du temps estimé en fonction de la vitesse (45 km/h)
        const minutes = Math.ceil(this.distanceRestante / (this.vitesseMoyenne / 60));
        this.tempsEstime = `${minutes} min`;
      } else {
        // Le livreur est arrivé
        this.distanceRestante = 0;
        this.tempsEstime = 'Arrivé';
        this.livreurInfo.statut = 'Livré';
        clearInterval(this.intervalId);
      }
    }, 4000);
  }

  centrerCarte(): void {
    if (this.map && this.coordsLivreur) {
      this.map.setView(this.toLatLgn(this.coordsLivreur), 14, {
        animate: true,
        duration: 1.0
      });
    }
  }

  rafraichirPosition(): void {
    this.ajusterCamera();
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.map) {
      this.map.remove();
    }
  }

  getStatusStyles(statut: string): string {
    const styles: { [key: string]: string } = {
      'En attente de paiement': 'bg-red-100 text-red-800 border border-red-200',
      'En attente': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'Confirmée': 'bg-blue-100 text-blue-800 border border-blue-200',
      'Expédiée': 'bg-purple-100 text-purple-800 border border-purple-200',
      'Livrée': 'bg-green-100 text-green-800 border border-green-200',
      'Annulée': 'bg-red-100 text-red-800 border border-red-200'
    };
    return styles[statut] || 'bg-gray-100 text-gray-800';
  }
}
