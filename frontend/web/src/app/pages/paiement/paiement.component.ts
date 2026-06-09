import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PanierService } from '../../services/panier.service';
import { CommandeService } from '../../services/commande.service';

@Component({
  selector: 'app-paiement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 font-outfit py-12 flex items-center justify-center relative overflow-hidden">
      <!-- Arrière-plans décoratifs flous -->
      <div class="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#008a5d]/10 blur-3xl"></div>
      <div class="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#facc15]/10 blur-3xl"></div>

      <div class="container mx-auto px-4 max-w-xl relative z-10">
        <!-- Boîte de Paiement Glassmorphism -->
        <div class="bg-white/85 backdrop-blur-md rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/20 p-8 md:p-10">
          
          <!-- En-tête -->
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-[#008a5d]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-[#008a5d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 class="text-3xl font-black text-gray-900 leading-none mb-2">Portefeuille Électronique</h1>
            <p class="text-gray-500 font-medium text-sm">Sécurisé par AGRIMA Pay</p>
          </div>

          <!-- Détails Commande -->
          <div class="bg-gray-50/50 border border-gray-100 rounded-2xl p-5 mb-6 flex justify-between items-center text-sm">
            <div>
              <p class="text-gray-400 font-bold uppercase text-[10px] tracking-wider">Commande</p>
              <p class="font-black text-gray-800">{{ numeroCommande }}</p>
            </div>
            <div class="text-right">
              <p class="text-gray-400 font-bold uppercase text-[10px] tracking-wider">Montant Total</p>
              <p class="font-black text-[#008a5d] text-lg">{{ montantTotal | number }} FCFA</p>
            </div>
          </div>

          <!-- Sélection de l'Opérateur -->
          <div class="mb-6">
            <label class="block text-sm font-bold text-gray-700 mb-3">Choisissez votre opérateur *</label>
            <div class="grid grid-cols-2 gap-4">
              <!-- Orange Money -->
              <button 
                type="button"
                (click)="selectionnerOperateur('orange')"
                [class]="'p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 group relative overflow-hidden active:scale-95 ' + 
                  (operateur === 'orange' ? 'border-[#FF6600] bg-[#FF6600]/5 shadow-md shadow-[#FF6600]/10' : 'border-gray-200 bg-white hover:border-gray-300')"
              >
                <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                  <img src="assets/images/om_logo.webp" class="w-full h-full object-cover" alt="Orange Money" onerror="this.src='https://cdn.icon-icons.com/icons2/2699/PNG/512/orange_logo_icon_170176.png'">
                </div>
                <span class="font-black text-sm" [class.text-[#FF6600]]="operateur === 'orange'" [class.text-gray-700]="operateur !== 'orange'">Orange Money</span>
                <div *ngIf="operateur === 'orange'" class="absolute top-2 right-2 w-4 h-4 bg-[#FF6600] rounded-full flex items-center justify-center text-white text-[9px] font-bold">✓</div>
              </button>

              <!-- MTN MoMo -->
              <button 
                type="button"
                (click)="selectionnerOperateur('mtn')"
                [class]="'p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 group relative overflow-hidden active:scale-95 ' + 
                  (operateur === 'mtn' ? 'border-[#ffcb05] bg-[#ffcb05]/5 shadow-md shadow-[#ffcb05]/10' : 'border-gray-200 bg-white hover:border-gray-300')"
              >
                <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                  <img src="assets/images/momo_logo.webp" class="w-full h-full object-cover" alt="MTN Mobile Money" onerror="this.src='https://seeklogo.com/images/M/mtn-logo-47E4B65F5C-seeklogo.com.png'">
                </div>
                <span class="font-black text-sm" [class.text-[#cc9b00]]="operateur === 'mtn'" [class.text-gray-700]="operateur !== 'mtn'">MTN MoMo</span>
                <div *ngIf="operateur === 'mtn'" class="absolute top-2 right-2 w-4 h-4 bg-[#ffcb05] rounded-full flex items-center justify-center text-white text-[9px] font-bold">✓</div>
              </button>
            </div>
          </div>

          <!-- Saisie du Numéro de téléphone -->
          <div class="mb-8">
            <label class="block text-sm font-bold text-gray-700 mb-2">Numéro de téléphone de paiement *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span class="text-gray-400 font-bold text-sm">+237</span>
              </div>
              <input 
                type="tel" 
                [(ngModel)]="telephone"
                (ngModelChange)="detecterOperateur($event)"
                placeholder="6xx xxx xxx"
                class="w-full pl-16 pr-5 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-[#008a5d] focus:outline-none transition-all font-bold text-gray-800 text-lg tracking-wider"
              >
            </div>
            <p class="text-xs text-gray-400 font-medium mt-2">
              Un message de validation (Push USSD) sera envoyé sur ce téléphone pour confirmer la transaction.
            </p>
          </div>

          <!-- Actions -->
          <div class="space-y-4">
            <button 
              (click)="initierPaiement()" 
              [disabled]="!telephone || !operateur"
              class="w-full h-12 flex items-center justify-center border-2 border-gray-900 bg-gray-900 text-white px-6 rounded-full font-semibold hover:bg-[#008a5d] hover:border-[#008a5d] hover:text-white transition-all duration-300 transform active:scale-98 shadow-md disabled:bg-gray-200 disabled:border-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:transform-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Valider le Paiement
            </button>
            <button 
              (click)="annuler()" 
              class="w-full border-2 border-gray-200 text-gray-600 bg-white h-12 rounded-full font-bold hover:bg-red-100 transition-all text-sm active:scale-95"
            >
              Annuler et retourner
            </button>
          </div>
        </div>
      </div>

      <!-- Overlay Loader de Paiement Réaliste -->
      <div *ngIf="paiementEnCours" class="fixed inset-0 bg-gray-900/80 backdrop-blur-md z-50 flex items-center justify-center">
        <div class="bg-white rounded-3xl p-8 max-w-sm w-full mx-4 shadow-2xl text-center space-y-6 animate-slideUp">
          <!-- Spinner de Chargement -->
          <div class="relative w-24 h-24 mx-auto">
            <!-- Spinner -->
            <div class="absolute inset-0 rounded-full border-4 border-gray-100"></div>
            <div class="absolute inset-0 rounded-full border-4 border-t-[#008a5d] border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
            
            <!-- Logo Opérateur Dynamique dans le Spinner -->
            <div class="absolute inset-2 bg-gray-50 rounded-full flex items-center justify-center overflow-hidden">
              <img *ngIf="operateur === 'orange'" src="assets/images/om_logo.webp" class="w-full h-full object-cover animate-pulse" alt="Orange" onerror="this.src='https://cdn.icon-icons.com/icons2/2699/PNG/512/orange_logo_icon_170176.png'">
              <img *ngIf="operateur === 'mtn'" src="assets/images/momo_logo.webp" class="w-full h-full object-cover animate-pulse" alt="MTN" onerror="this.src='https://seeklogo.com/images/M/mtn-logo-47E4B65F5C-seeklogo.com.png'">
            </div>
          </div>

          <!-- Étape de Chargement Dynamique -->
          <div class="space-y-2">
            <h3 class="font-black text-xl text-gray-900">Transaction en cours</h3>
            <p class="text-sm text-gray-500 font-medium leading-relaxed px-4">
              {{ etapeMessage }}
            </p>
          </div>

          <!-- Barre de progression -->
          <div class="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div 
              class="bg-[#008a5d] h-1.5 transition-all duration-500 ease-out" 
              [style.width.%]="pourcentageProgression"
            ></div>
          </div>

          <p class="text-xs text-gray-400 font-medium">
            Ne fermez pas cette fenêtre durant l'opération.
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
    .font-outfit { font-family: 'Outfit', sans-serif; }
    
    @keyframes slideUp { 
      from { opacity: 0; transform: translateY(20px); } 
      to { opacity: 1; transform: translateY(0); } 
    }
    .animate-slideUp { 
      animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; 
    }
  `]
})
export class PaiementComponent implements OnInit {
  numeroCommande = '';
  montantTotal = 0;
  telephone = '';
  operateur: 'orange' | 'mtn' | null = null;

  paiementEnCours = false;
  etapeMessage = '';
  pourcentageProgression = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private panierService: PanierService,
    private commandeService: CommandeService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.numeroCommande = params['numero'] || '';
      this.montantTotal = +params['total'] || 0;
      this.telephone = params['telephone'] || '';

      // Nettoyer l'éventuel préfixe +237 si le numéro est déjà préfixé
      if (this.telephone.startsWith('+237')) {
        this.telephone = this.telephone.replace('+237', '').trim();
      } else if (this.telephone.startsWith('237')) {
        this.telephone = this.telephone.substring(3).trim();
      }

      // Auto-détecter l'opérateur en fonction des préfixes du Cameroun
      this.detecterOperateur(this.telephone);
    });
  }

  detecterOperateur(tel: string): void {
    if (!tel) {
      this.operateur = null;
      return;
    }
    const cleanTel = tel.replace(/\s+/g, '');

    // MTN Cameroun : 67x, 650-654, 68x
    if (/^(67|650|651|652|653|654|68)/.test(cleanTel)) {
      this.operateur = 'mtn';
    }
    // Orange Cameroun : 69x, 655-659
    else if (/^(69|655|656|657|658|659)/.test(cleanTel)) {
      this.operateur = 'orange';
    } else {
      this.operateur = null;
    }
  }

  selectionnerOperateur(op: 'orange' | 'mtn'): void {
    this.operateur = op;
  }

  initierPaiement(): void {
    if (!this.telephone || !this.operateur) return;

    this.paiementEnCours = true;
    this.simulerPaiement();
  }

  simulerPaiement(): void {
    const etapes = [
      { msg: 'Connexion aux serveurs sécurisés de l\'opérateur...', prog: 25, delay: 1500 },
      { msg: `Envoi d'une demande d'autorisation Push USSD sur le numéro +237 ${this.telephone}...`, prog: 50, delay: 2000 },
      { msg: 'En attente de votre confirmation. Tapez votre code secret PIN de validation sur votre téléphone...', prog: 75, delay: 3000 },
      { msg: 'Paiement autorisé et confirmé ! Finalisation de la transaction...', prog: 100, delay: 1500 }
    ];

    let currentStep = 0;

    const executerEtape = () => {
      if (currentStep < etapes.length) {
        const etape = etapes[currentStep];
        this.etapeMessage = etape.msg;
        this.pourcentageProgression = etape.prog;

        setTimeout(() => {
          currentStep++;
          executerEtape();
        }, etape.delay);
      } else {
        this.finaliserPaiementSuccess();
      }
    };

    executerEtape();
  }

  finaliserPaiementSuccess(): void {
    // 1. Mettre à jour le statut de la commande en "En attente" (confirmée/payée)
    this.commandeService.mettreAJourStatut(this.numeroCommande, 'En attente');

    // 2. Vider le panier
    this.panierService.viderPanier();

    // 3. Fermer le loader
    this.paiementEnCours = false;

    // 4. Rediriger vers la page de suivi de commande avec succès
    this.router.navigate(['/suivi-commande'], { queryParams: { numero: this.numeroCommande, paye: 'true' } });
  }

  annuler(): void {
    if (confirm('Voulez-vous vraiment annuler le paiement ? Votre commande restera enregistrée en attente de paiement.')) {
      this.router.navigate(['/commande']);
    }
  }
}
