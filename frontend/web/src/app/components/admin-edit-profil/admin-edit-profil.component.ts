import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfilAdmin, AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-admin-edit-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm transition-opacity" *ngIf="afficherModal" (click)="fermerModal()">
      <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-8 shadow-2xl ring-1 ring-slate-100" (click)="$event.stopPropagation()">
        
        <div class="mb-8 flex items-start justify-between">
          <div>
            <h2 class="text-2xl font-black text-slate-900">{{ isCreation ? 'Ajouter un utilisateur' : 'Éditer le profil' }}</h2>
            <p class="mt-1 text-sm text-slate-500" *ngIf="!isCreation">Modification des informations de <strong class="text-emerald-700">{{ profil?.nom }}</strong></p>
            <p class="mt-1 text-sm text-slate-500" *ngIf="isCreation">Renseignez les informations pour créer un nouveau compte.</p>
          </div>
          <button class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800" (click)="fermerModal()">
            <span class="material-icons">close</span>
          </button>
        </div>

        <form (ngSubmit)="sauvegarder()" *ngIf="profil" class="space-y-6">
          <!-- Champs structurés en grille -->
          <div class="grid gap-5 sm:grid-cols-2">
            
            <div class="space-y-1.5" *ngIf="isCreation">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Nom complet</label>
              <input type="text" [(ngModel)]="profil.nom" name="nom" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" required />
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Email</label>
              <input type="email" [(ngModel)]="profil.email" name="email" [readonly]="!isCreation" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-50" [class.opacity-60]="!isCreation" required />
            </div>

            <div class="space-y-1.5" *ngIf="isCreation">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Mot de passe</label>
              <input type="password" [(ngModel)]="profil.motDePasse" name="motDePasse" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" required minlength="6" />
            </div>

            <div class="space-y-1.5" *ngIf="isCreation">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Rôle</label>
              <select [(ngModel)]="profil.role" name="role" class="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" required>
                <option value="ROLE_CONSOMMATEUR">Consommateur</option>
                <option value="ROLE_PRODUCTEUR">Producteur</option>
                <option value="ROLE_LIVREUR">Livreur</option>
                <option value="ROLE_MODERATEUR">Modérateur</option>
              </select>
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Téléphone</label>
              <input type="tel" [(ngModel)]="profil.telephone" name="telephone" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" />
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Localisation</label>
              <input type="text" [(ngModel)]="profil.localisation" name="localisation" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" />
            </div>
            
            <div class="space-y-1.5">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Score de confiance (%)</label>
              <input type="number" [(ngModel)]="profil.scoreConfiance" name="scoreConfiance" min="0" max="100" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" />
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">Statut</label>
              <select [(ngModel)]="profil.statut" name="statut" class="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10">
                <option value="Actif">Actif</option>
                <option value="En attente">En attente</option>
                <option value="Suspendu">Suspendu</option>
              </select>
            </div>
          </div>

          <!-- Section conditionnelle pour Producteur -->
          <div *ngIf="profil.role === 'ROLE_PRODUCTEUR'" class="mt-2 rounded-2xl bg-emerald-50/70 p-5 ring-1 ring-emerald-100">
            <h3 class="mb-4 flex items-center gap-2 text-sm font-bold text-emerald-800">
              <span class="material-icons text-lg">agriculture</span> Informations Producteur
            </h3>
            <div class="grid gap-5 sm:grid-cols-2">
              <div class="space-y-1.5">
                <label class="text-xs font-bold uppercase tracking-wider text-emerald-700">Siret</label>
                <input type="text" [(ngModel)]="profil.siret" name="siret" class="w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-emerald-900 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20" />
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-bold uppercase tracking-wider text-emerald-700">Nom de l'exploitation</label>
                <input type="text" [(ngModel)]="profil.nomExploitation" name="nomExploitation" class="w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-emerald-900 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20" />
              </div>
            </div>
          </div>

          <!-- Section conditionnelle pour Livreur -->
          <div *ngIf="profil.role === 'ROLE_LIVREUR'" class="mt-2 rounded-2xl bg-blue-50/70 p-5 ring-1 ring-blue-100">
            <h3 class="mb-4 flex items-center gap-2 text-sm font-bold text-blue-800">
              <span class="material-icons text-lg">local_shipping</span> Informations Livreur
            </h3>
            <div class="grid gap-5 sm:grid-cols-2">
              <div class="space-y-1.5">
                <label class="text-xs font-bold uppercase tracking-wider text-blue-700">Véhicule</label>
                <input type="text" [(ngModel)]="profil.vehicule" name="vehicule" class="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-blue-900 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" />
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-bold uppercase tracking-wider text-blue-700">Immatriculation</label>
                <input type="text" [(ngModel)]="profil.plaqueImmatriculation" name="plaqueImmatriculation" class="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-blue-900 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" />
              </div>
            </div>
          </div>

          <div class="mt-8 flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button type="button" class="rounded-xl bg-slate-100 px-6 py-3 text-sm font-bold text-slate-600 transition-all hover:bg-slate-200 active:scale-95" (click)="fermerModal()">Annuler</button>
            <button type="submit" class="flex items-center justify-center gap-2 w-40 cursor-pointer bg-gray-900 text-white py-3.5 rounded-2xl font-bold text-xs hover:bg-[#008a5d] transition-all transform active:scale-95 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed" [disabled]="chargement">
              <span class="material-icons text-base" *ngIf="!chargement">save</span>
              <span class="material-icons text-base animate-spin" *ngIf="chargement">sync</span>
              {{ chargement ? 'Enregistrement...' : 'Sauvegarder' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class AdminEditProfilComponent {
  @Input() profil: ProfilAdmin | null = null;
  @Input() afficherModal = false;
  @Input() isCreation = false;
  @Output() afficherModalChange = new EventEmitter<boolean>();
  @Output() profilCree = new EventEmitter<ProfilAdmin>();

  chargement = false;

  constructor(private adminService: AdminService) {}

  sauvegarder(): void {
    if (!this.profil) return;

    this.chargement = true;
    if (this.isCreation) {
      // Simuler l'ajout
      setTimeout(() => {
        if (this.profil) {
           this.profil.id = Date.now(); // Générer un ID factice
           this.profilCree.emit(this.profil);
        }
        this.chargement = false;
        this.fermerModal();
      }, 500);
    } else {
      this.adminService.mettreAJourProfil(this.profil.id, this.profil).subscribe({
        next: () => {
          this.chargement = false;
          this.fermerModal();
        },
        error: (error) => {
          console.error('Erreur lors de la sauvegarde', error);
          this.chargement = false;
        }
      });
    }
  }

  fermerModal(): void {
    this.afficherModal = false;
    this.afficherModalChange.emit(false);
  }
}
