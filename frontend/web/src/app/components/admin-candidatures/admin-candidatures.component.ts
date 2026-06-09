import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Candidature {
  id: number;
  nom: string;
  telephone: string;
  ville: string;
  typeExploitation: string;
  dateSoumission: string;
  statut: 'En attente' | 'Approuvée' | 'Rejetée';
  produits: string[];
}

@Component({
  selector: 'app-admin-candidatures',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-slideUp">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-black text-slate-900">Candidatures Producteurs</h2>
          <p class="mt-1 text-sm text-slate-500">Gérez les demandes des vendeurs souhaitant rejoindre AGRIMA.</p>
        </div>
        <div class="flex items-center gap-2 rounded-2xl bg-slate-50 p-1 ring-1 ring-slate-200">
          <button (click)="filtre = 'TOUTES'" [class]="'rounded-xl px-4 py-2 text-sm font-bold transition-all ' + (filtre === 'TOUTES' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:bg-slate-100')">Toutes</button>
          <button (click)="filtre = 'EN_ATTENTE'" [class]="'rounded-xl px-4 py-2 text-sm font-bold transition-all ' + (filtre === 'EN_ATTENTE' ? 'bg-orange-50 text-orange-700 shadow-sm' : 'text-slate-500 hover:bg-slate-100')">En attente ({{ getNbEnAttente() }})</button>
        </div>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article *ngFor="let cand of candidaturesFiltrees" class="flex flex-col justify-between rounded-[24px] bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:-translate-y-1 hover:shadow-xl">
          <div>
            <div class="flex items-start justify-between gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <span class="material-icons">storefront</span>
              </div>
              <span [class]="getBadgeClass(cand.statut)">{{ cand.statut }}</span>
            </div>
            
            <h3 class="mt-4 text-xl font-black text-slate-900">{{ cand.nom }}</h3>
            
            <div class="mt-4 space-y-2">
              <div class="flex items-center gap-2 text-sm text-slate-600">
                <span class="material-icons text-[1rem] text-slate-400">phone</span>
                {{ cand.telephone }}
              </div>
              <div class="flex items-center gap-2 text-sm text-slate-600">
                <span class="material-icons text-[1rem] text-slate-400">place</span>
                {{ cand.ville }}
              </div>
              <div class="flex items-center gap-2 text-sm text-slate-600">
                <span class="material-icons text-[1rem] text-slate-400">agriculture</span>
                {{ cand.typeExploitation }}
              </div>
              <div class="flex items-center gap-2 text-sm text-slate-600">
                <span class="material-icons text-[1rem] text-slate-400">inventory_2</span>
                <span class="truncate">{{ cand.produits.join(', ') }}</span>
              </div>
            </div>
          </div>

          <div class="mt-6 border-t border-slate-100 pt-5" *ngIf="cand.statut === 'En attente'">
            <div class="flex items-center gap-3">
              <button class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white transition-all hover:bg-emerald-700 active:scale-95" (click)="approuver(cand)">
                <span class="material-icons text-base">check</span>
                Accepter
              </button>
              <button class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 py-2.5 text-sm font-bold text-red-600 transition-all hover:bg-red-100 active:scale-95" (click)="rejeter(cand)">
                <span class="material-icons text-base">close</span>
                Refuser
              </button>
            </div>
          </div>
          
          <div class="mt-6 border-t border-slate-100 pt-5" *ngIf="cand.statut !== 'En attente'">
             <p class="text-center text-sm font-semibold text-slate-500">Candidature traitée le {{ cand.dateSoumission }}</p>
          </div>
        </article>
      </div>
      
      <div *ngIf="candidaturesFiltrees.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
        <div class="flex h-20 w-20 items-center justify-center rounded-full bg-slate-50">
          <span class="material-icons text-4xl text-slate-300">inbox</span>
        </div>
        <h3 class="mt-4 text-lg font-bold text-slate-900">Aucune candidature</h3>
        <p class="text-sm text-slate-500">Il n'y a aucune candidature correspondant à ce filtre.</p>
      </div>
    </div>
  `,
  styles: [`
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .animate-slideUp { animation: slideUp 0.4s ease-out forwards; }
  `]
})
export class AdminCandidaturesComponent {
  filtre: 'TOUTES' | 'EN_ATTENTE' = 'EN_ATTENTE';

  candidatures: Candidature[] = [
    {
      id: 1,
      nom: 'Moussa Bello',
      telephone: '690 12 34 56',
      ville: 'Maroua',
      typeExploitation: 'Grande Ferme',
      dateSoumission: '24/05/2026',
      statut: 'En attente',
      produits: ['Oignons', 'Tomates', 'Maïs']
    },
    {
      id: 2,
      nom: 'Coopérative Les Femmes Unies',
      telephone: '677 88 99 00',
      ville: 'Bafoussam',
      typeExploitation: 'Coopérative',
      dateSoumission: '23/05/2026',
      statut: 'En attente',
      produits: ['Pommes de terre', 'Haricots', 'Carottes']
    },
    {
      id: 3,
      nom: 'Jean Paul Talla',
      telephone: '655 44 33 22',
      ville: 'Dschang',
      typeExploitation: 'Élevage',
      dateSoumission: '20/05/2026',
      statut: 'Approuvée',
      produits: ['Poulets', 'Oeufs']
    }
  ];

  get candidaturesFiltrees() {
    if (this.filtre === 'EN_ATTENTE') {
      return this.candidatures.filter(c => c.statut === 'En attente');
    }
    return this.candidatures;
  }

  getNbEnAttente(): number {
    return this.candidatures.filter(c => c.statut === 'En attente').length;
  }

  getBadgeClass(statut: string): string {
    const base = 'rounded-full px-3 py-1 text-xs font-bold ';
    if (statut === 'En attente') return base + 'bg-orange-50 text-orange-700 ring-1 ring-orange-200/50';
    if (statut === 'Approuvée') return base + 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/50';
    return base + 'bg-red-50 text-red-700 ring-1 ring-red-200/50';
  }

  approuver(cand: Candidature): void {
    cand.statut = 'Approuvée';
    // Logique pour créer un compte utilisateur
  }

  rejeter(cand: Candidature): void {
    cand.statut = 'Rejetée';
  }
}
