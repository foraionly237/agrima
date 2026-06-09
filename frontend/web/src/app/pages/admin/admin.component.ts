import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminService, ProfilAdmin } from '../../services/admin.service';
import { AdminModerationComponent } from '../../components/admin-moderation/admin-moderation.component';
import { AdminStatisticsComponent } from '../../components/admin-statistics/admin-statistics.component';
import { AdminEditProfilComponent } from '../../components/admin-edit-profil/admin-edit-profil.component';
import { AdminCandidaturesComponent } from '../../components/admin-candidatures/admin-candidatures.component';

type RoleGestion = 'ROLE_CONSOMMATEUR' | 'ROLE_PRODUCTEUR' | 'ROLE_LIVREUR' | 'ROLE_MODERATEUR' | 'ROLE_ADMIN';
type StatutGestion = 'Actif' | 'En attente' | 'Suspendu';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, AdminModerationComponent, AdminStatisticsComponent, AdminEditProfilComponent, AdminCandidaturesComponent],
  template: `
    <div class="admin-shell min-h-screen relative px-4 py-10 !bg-transparent">
      <div class="fixed inset-0 bg-cover bg-center bg-no-repeat z-0 animate-ken-burns" style="background-image: url('assets/images/champs_mais.png');"></div>
      <div class="fixed inset-0 bg-slate-900/30 pointer-events-none z-10"></div>
      <div class="mx-auto max-w-7xl relative z-20 bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl p-6 md:p-8">
        <!-- Onglets de navigation -->
        <div class="flex gap-2 border-b-2 border-slate-200 mb-8 tabs-scroll px-1">
          <button
            *ngFor="let tab of tabs"
            (click)="ongletActif = tab.id"
            [class]="'flex items-center gap-2 px-6 py-3.5 text-sm transition-all border-b-2 -mb-[2px] ' + (ongletActif === tab.id ? 'tab-active bg-emerald-600 text-white font-bold shadow-sm border-emerald-700' : 'tab-inactive text-slate-500 border-transparent hover:text-emerald-700 hover:bg-emerald-50')"
          >
            <img [src]="tab.icon" class="w-5 h-5" [alt]="tab.label">
            {{ tab.label }}
          </button>
        </div>

        <!-- Onglet: Vue d'ensemble -->
        <div *ngIf="ongletActif === 'overview'">
          <div class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <article class="admin-stat-card rounded-3xl p-5" *ngFor="let stat of stats">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{{ stat.label }}</p>
                  <p class="mt-3 text-3xl font-black text-slate-900">{{ stat.value }}</p>
                </div>
                <span class="rounded-2xl bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{{ stat.hint }}</span>
              </div>
              <p class="mt-3 text-sm text-slate-500">{{ stat.description }}</p>
            </article>
          </div>

          <div class="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <section class="relative rounded-[28px] bg-white p-6 shadow-lg shadow-slate-200/70 ring-1 ring-slate-100">
              <!-- Bouton Ajouter -->
              <button type="button" (click)="ajouterProfil()" class="absolute -right-3 -top-3 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-600/30 transition-all hover:scale-110 hover:bg-emerald-700" title="Ajouter un utilisateur">
                <span class="material-icons text-3xl">person_add</span>
              </button>
              <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 class="text-2xl font-black text-slate-900">Gestion des profils</h2>
                  <p class="mt-1 text-sm text-slate-500">Filtrer les comptes, consulter les risques et ouvrir une action rapide.</p>
                </div>
              </div>

              <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                <select
                  (change)="changerFiltreRole($any($event.target).value)"
                  class="filter-chip cursor-pointer bg-white pr-8 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option *ngFor="let filtre of filtresRole" [value]="filtre.value" [selected]="filtreRoleActif === filtre.value">
                    {{ filtre.label }}
                  </option>
                </select>
                
                <div class="flex flex-wrap gap-2">
                  <button
                    *ngFor="let filtre of filtresStatut"
                    type="button"
                    (click)="changerFiltreStatut(filtre.value)"
                    [class]="getFilterClass(filtreStatutActif === filtre.value)"
                  >
                    {{ filtre.label }}
                  </button>
                </div>
              </div>


              <!-- Actions de groupe -->
              <div class="mt-4 flex items-center gap-3 rounded-2xl bg-red-50 p-3 ring-1 ring-red-100 transition-all" *ngIf="profilsSelectionnes.length > 0">
                <span class="text-sm font-bold text-red-800">{{ profilsSelectionnes.length }} profil(s) sélectionné(s)</span>
                <button type="button" class="ml-auto flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700" (click)="supprimerSelection()">
                  <span class="material-icons text-sm">delete</span>
                  Supprimer la sélection
                </button>
              </div>

              <div class="mt-4 overflow-hidden rounded-[24px] border border-slate-100">
                <div class="hidden lg:grid-cols-[3rem_minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.6fr)] gap-4 bg-slate-50 px-5 py-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400 lg:grid">
                  <div class="flex items-center justify-center">
                    <input type="checkbox" class="h-4 w-4 cursor-pointer rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" [checked]="tousSelectionnes()" (change)="basculerToutSelection()" />
                  </div>
                  <span>Profil</span>
                  <span>Rôle</span>
                  <span>Statut</span>
                  <span>Confiance</span>
                  <span>Action</span>
                </div>

                <div *ngFor="let profil of profilsFiltres" class="border-t border-slate-100 first:border-t-0 cursor-pointer hover:bg-emerald-50/40 transition-colors" (click)="selectionnerProfil(profil)">
                  <div class="grid gap-4 px-5 py-5 lg:grid-cols-[3rem_minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.6fr)] lg:items-center">
                    <div class="flex items-center justify-center">
                      <input type="checkbox" class="h-4 w-4 cursor-pointer rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" [checked]="estSelectionne(profil.id)" (change)="basculerSelection(profil.id)" />
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-3">
                        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-sm font-black text-emerald-700">
                          {{ getInitiales(profil.nom) }}
                        </div>
                        <div class="min-w-0 flex-1">
                          <p class="text-left text-base font-black text-slate-900 truncate">
                            {{ profil.nom }}
                          </p>
                          <p class="text-sm text-slate-500 truncate">{{ profil.email }}</p>
                        </div>
                      </div>
                      <div class="mt-3 flex flex-wrap gap-2">
                        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600" *ngFor="let tag of profil.tags || []">{{ tag }}</span>
                      </div>
                    </div>

                    <div class="min-w-0">
                      <p class="text-sm font-bold text-slate-900 truncate">{{ getRoleLabel(profil.role) }}</p>
                      <p class="mt-1 text-sm text-slate-500 truncate">{{ profil.localisation }}</p>
                    </div>

                    <div class="min-w-0">
                      <span [class]="getStatusBadgeClass(profil.statut)">{{ profil.statut }}</span>
                      <p class="mt-2 text-xs text-slate-500 truncate">Signalements: {{ profil.nbSignalements }}</p>
                    </div>

                    <div class="min-w-0">
                      <p class="text-lg font-black text-slate-900">{{ profil.scoreConfiance }}%</p>
                      <p class="text-xs text-slate-500 truncate">Note {{ profil.note }}/5</p>
                    </div>

                    <div class="flex flex-wrap gap-2 lg:justify-end">
                      <div class="group relative">
                        <button type="button" class="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                          <span class="material-icons">more_vert</span>
                        </button>
                        
                        <!-- Menu déroulant -->
                        <div class="absolute right-0 top-full z-10 hidden w-40 flex-col gap-1 pt-1 group-hover:flex">
                          <div class="flex flex-col gap-1 rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-200">
                            <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50" (click)="$event.stopPropagation(); editerProfil(profil)">
                              <span class="material-icons text-[1.2rem]">edit</span>
                              Modifier
                            </button>
                            <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50" (click)="$event.stopPropagation(); supprimerProfil(profil.id)">
                              <span class="material-icons text-[1.2rem]">delete</span>
                              Supprimer
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <aside class="space-y-6" *ngIf="profilSelectionne">
              <section class="rounded-[28px] bg-white p-6 shadow-lg shadow-slate-200/70 ring-1 ring-slate-100">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">Fiche profil</p>
                    <h2 class="mt-2 text-2xl font-black text-slate-900">{{ profilSelectionne.nom }}</h2>
                    <p class="mt-1 text-sm text-slate-500">{{ getRoleLabel(profilSelectionne.role) }}</p>
                  </div>
                  <span [class]="getStatusBadgeClass(profilSelectionne.statut)">{{ profilSelectionne.statut }}</span>
                </div>

                <div class="mt-6 grid gap-4 sm:grid-cols-2">
                  <div class="admin-detail-card rounded-2xl p-4">
                    <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Téléphone</p>
                    <p class="mt-2 font-bold text-slate-900">{{ profilSelectionne.telephone }}</p>
                  </div>
                  <div class="admin-detail-card rounded-2xl p-4">
                    <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Portefeuille</p>
                    <p class="mt-2 font-bold text-slate-900">{{ profilSelectionne.portefeuille }}</p>
                  </div>
                  <div class="admin-detail-card rounded-2xl p-4">
                    <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Inscription</p>
                    <p class="mt-2 font-bold text-slate-900">{{ profilSelectionne.dateInscription }}</p>
                  </div>
                  <div class="admin-detail-card rounded-2xl p-4">
                    <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Dernière activité</p>
                    <p class="mt-2 font-bold text-slate-900">{{ profilSelectionne.derniereActivite }}</p>
                  </div>
                </div>

                <div class="mt-6 rounded-3xl bg-slate-50 p-5">
                  <div class="flex items-center justify-between gap-3">
                    <div>
                      <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Risque modération</p>
                      <p class="mt-2 flex items-center gap-2 text-2xl font-black text-slate-900" [innerHTML]="getNiveauRisque(profilSelectionne)"></p>
                    </div>
                    <div class="rounded-2xl bg-white px-4 py-2 text-right shadow-sm">
                      <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Confiance</p>
                      <p class="mt-1 text-xl font-black text-emerald-700">{{ profilSelectionne.scoreConfiance }}%</p>
                    </div>
                  </div>
                  <div class="mt-4 h-3 overflow-hidden rounded-full bg-white">
                    <div class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400" [style.width.%]="profilSelectionne.scoreConfiance"></div>
                  </div>
                </div>

                <div class="mt-6 space-y-3">
                  <button type="button" class="flex items-center justify-center gap-2 w-full cursor-pointer bg-gray-900 text-white py-3.5 rounded-2xl font-bold text-xs hover:bg-[#008a5d] transition-all transform active:scale-95 shadow-lg" (click)="validerProfil()">Valider le profil</button>
                  <button type="button" class="flex items-center justify-center gap-2 w-full cursor-pointer bg-orange-50 text-orange-700 py-3.5 rounded-2xl font-bold text-xs hover:bg-orange-100 transition-all transform active:scale-95" (click)="ongletActif = 'moderation'">Modérer</button>
                  <button type="button" class="flex items-center justify-center gap-2 w-full cursor-pointer bg-slate-50 text-slate-600 py-3.5 rounded-2xl font-bold text-xs border border-slate-200 hover:bg-slate-200 transition-all transform active:scale-95" (click)="afficherEdition = true">Éditer</button>
                </div>
              </section>

              <section class="rounded-[28px] bg-white p-6 shadow-lg shadow-slate-200/70 ring-1 ring-slate-100">
                <div class="flex items-center justify-between gap-3">
                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">File prioritaire</p>
                    <h2 class="mt-2 text-2xl font-black text-slate-900">Actions du jour</h2>
                  </div>
                  <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{{ profilsUrgents.length }} cas</span>
                </div>

                <div class="mt-5 space-y-3">
                  <article *ngFor="let profil of profilsUrgents" class="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <div class="flex items-start justify-between gap-3">
                      <div>
                        <p class="font-bold text-slate-900">{{ profil.nom }}</p>
                        <p class="mt-1 text-sm text-slate-500">{{ getRoleLabel(profil.role) }} • {{ profil.localisation }}</p>
                      </div>
                      <span [class]="getStatusBadgeClass(profil.statut)">{{ profil.statut }}</span>
                    </div>
                    <div class="mt-3 flex items-center justify-between text-sm">
                      <span class="text-slate-500">Signalements: {{ profil.nbSignalements }}</span>
                      <button type="button" class="font-bold text-emerald-700 hover:text-emerald-800" (click)="selectionnerProfil(profil)">Examiner</button>
                    </div>
                  </article>
                </div>
              </section>
            </aside>
          </div>
        </div>

        <!-- Onglet: Modération -->
        <div *ngIf="ongletActif === 'moderation'">
          <app-admin-moderation></app-admin-moderation>
        </div>

        <!-- Onglet: Statistiques -->
        <div *ngIf="ongletActif === 'statistics'">
          <app-admin-statistics></app-admin-statistics>
        </div>
        
        <!-- Onglet: Candidatures -->
        <div *ngIf="ongletActif === 'candidatures'">
          <app-admin-candidatures></app-admin-candidatures>
        </div>
      </div>

      <!-- Modal d'édition/ajout -->
      <app-admin-edit-profil 
        [profil]="profilSelectionne" 
        [(afficherModal)]="afficherEdition"
        [isCreation]="modeCreation"
        (profilCree)="onProfilCree($event)"
      ></app-admin-edit-profil>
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

    .admin-shell {
      background:
        radial-gradient(circle at top left, rgba(16, 185, 129, 0.16), transparent 28%),
        radial-gradient(circle at top right, rgba(14, 165, 233, 0.12), transparent 22%),
        linear-gradient(180deg, #f8fdf9 0%, #f5f7fb 100%);
    }

    .admin-hero {
      background:
        radial-gradient(circle at top right, rgba(167, 243, 208, 0.22), transparent 24%),
        linear-gradient(135deg, #053b27 0%, #0c6b45 55%, #0ea86f 100%);
    }

    .admin-kicker {
      display: inline-flex;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.12);
      padding: 0.45rem 0.9rem;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      text-transform: uppercase;
    }

    .admin-glass-card {
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(12px);
    }

    .admin-stat-card {
      background: rgba(255, 255, 255, 0.94);
      border: 1px solid rgba(226, 232, 240, 0.8);
    }

    .admin-detail-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
    }

    .filter-chip {
      border-radius: 9999px;
      border: 1px solid #dbe4ee;
      padding: 0.65rem 1rem;
      font-size: 0.82rem;
      font-weight: 700;
      color: #475569;
      background: #ffffff;
      transition: all 0.2s ease;
    }

    .filter-chip:hover {
      border-color: #86efac;
      color: #047857;
      background: #f0fdf4;
    }

    .filter-chip-active {
      border-color: transparent;
      color: #ffffff;
      background: linear-gradient(135deg, #047857 0%, #16a34a 100%);
      box-shadow: 0 10px 22px rgba(5, 150, 105, 0.18);
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      border-radius: 9999px;
      padding: 0.45rem 0.8rem;
      font-size: 0.75rem;
      font-weight: 800;
    }

    .status-active {
      background: #ecfdf5;
      color: #047857;
    }

    .status-pending {
      background: #fff7ed;
      color: #c2410c;
    }

    .status-suspended {
      background: #fef2f2;
      color: #b91c1c;
    }

    .action-chip {
      border-radius: 9999px;
      padding: 0.6rem 0.95rem;
      font-size: 0.75rem;
      font-weight: 800;
      transition: all 0.2s ease;
    }

    .action-chip-primary {
      background: #ecfdf5;
      color: #047857;
      border: none;
      cursor: pointer;
    }

    .action-chip-primary:hover {
      background: #d1fae5;
    }

    .action-chip-muted {
      background: #f8fafc;
      color: #334155;
      border: 1px solid #e2e8f0;
      cursor: pointer;
    }

    .action-chip-muted:hover {
      background: #e2e8f0;
    }

    .admin-cta {
      border-radius: 9999px;
      padding: 0.9rem 1rem;
      font-weight: 800;
      transition: all 0.2s ease;
      cursor: pointer;
      border: none;
    }

    .admin-cta-primary {
      background: linear-gradient(135deg, #047857 0%, #16a34a 100%);
      color: #ffffff;
      box-shadow: 0 12px 24px rgba(5, 150, 105, 0.2);
    }

    .admin-cta-primary:hover {
      transform: translateY(-1px);
    }

    .admin-cta-secondary {
      background: #fff7ed;
      color: #c2410c;
    }

    .admin-cta-secondary:hover {
      background: #ffedd5;
    }

    .admin-cta-ghost {
      background: #f8fafc;
      color: #334155;
      border: 1px solid #e2e8f0;
    }

    .admin-cta-ghost:hover {
      background: #cbd5e1;
    }
  `]
})
export class AdminComponent implements OnInit {
  ongletActif = 'overview';
  afficherEdition = false;
  modeCreation = false;
  profilsSelectionnes: number[] = [];

  tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: 'assets/icones/vue-ensemble.png' },
    { id: 'moderation', label: 'Actions de modération', icon: 'assets/icones/moderation.webp' },
    { id: 'candidatures', label: 'Candidatures', icon: 'assets/icones/candidature.webp' },
    { id: 'statistics', label: 'Statistiques', icon: 'assets/icones/performance.png' }
  ];

  profils: ProfilAdmin[] = [];
  filtresRole: Array<{ label: string; value: RoleGestion | 'TOUS' }> = [
    { label: 'Tous les rôles', value: 'TOUS' },
    { label: 'Consommateurs', value: 'ROLE_CONSOMMATEUR' },
    { label: 'Producteurs', value: 'ROLE_PRODUCTEUR' },
    { label: 'Livreurs', value: 'ROLE_LIVREUR' },
    { label: 'Modérateurs', value: 'ROLE_MODERATEUR' }
  ];

  filtresStatut: Array<{ label: string; value: StatutGestion | 'TOUS' }> = [
    { label: 'Tous statuts', value: 'TOUS' },
    { label: 'Actifs', value: 'Actif' },
    { label: 'En attente', value: 'En attente' },
    { label: 'Suspendus', value: 'Suspendu' }
  ];

  filtreRoleActif: RoleGestion | 'TOUS' = 'TOUS';
  filtreStatutActif: StatutGestion | 'TOUS' = 'TOUS';

  changerFiltreRole(role: RoleGestion | 'TOUS'): void {
    this.filtreRoleActif = role;
    this.mettreAJourDonneesCalculees();
  }

  changerFiltreStatut(statut: StatutGestion | 'TOUS'): void {
    this.filtreStatutActif = statut;
    this.mettreAJourDonneesCalculees();
  }

  profilSelectionne: ProfilAdmin = {
    id: 0,
    nom: 'Aucun profil sélectionné',
    email: '',
    telephone: '',
    role: 'ROLE_CONSOMMATEUR',
    statut: 'Actif',
    localisation: '',
    dateInscription: '',
    derniereActivite: '',
    scoreConfiance: 0,
    nbSignalements: 0,
    note: 0,
    portefeuille: '',
    tags: []
  };

  constructor(private adminService: AdminService) {
    this.initializerDonneesDemo();
  }

  ngOnInit(): void {
    // Initialiser le premier profil de démonstration comme sélectionné
    if (this.profils && this.profils.length > 0 && this.profilSelectionne.id === 0) {
      this.profilSelectionne = this.profils[0];
    }

    // Charger les profils depuis l'API (optionnel - utilise les données de démo si l'API n'est pas disponible)
    this.adminService.chargerProfils();
    this.adminService.profils$.subscribe((profils) => {
      if (profils && profils.length > 0) {
        this.profils = profils;
        this.mettreAJourDonneesCalculees();
        if (!this.profilSelectionne || this.profilSelectionne.id === 0) {
          this.profilSelectionne = profils[0];
        }
      }
    });

    this.adminService.profilSelectionne$.subscribe((profil) => {
      if (profil) {
        this.profilSelectionne = profil;
      }
    });
  }

  private initializerDonneesDemo(): void {
    this.profils = [
      {
        id: 1,
        nom: 'Aline Mvondo',
        email: 'aline.mvondo@agrima.cm',
        telephone: '+237 690 110 112',
        role: 'ROLE_CONSOMMATEUR',
        statut: 'Actif',
        localisation: 'Yaoundé',
        dateInscription: '12 mars 2026',
        derniereActivite: 'Il y a 8 min',
        scoreConfiance: 94,
        nbSignalements: 0,
        note: 4.8,
        portefeuille: 'Wallet Premium',
        tags: ['client fidèle', 'paiement validé']
      },
      {
        id: 2,
        nom: 'Ferme Horizon Verte',
        email: 'contact@horizonverte.cm',
        telephone: '+237 677 540 887',
        role: 'ROLE_PRODUCTEUR',
        statut: 'En attente',
        localisation: 'Bafoussam',
        dateInscription: '04 avril 2026',
        derniereActivite: 'Il y a 37 min',
        scoreConfiance: 71,
        nbSignalements: 1,
        note: 4.3,
        portefeuille: 'Compte producteur',
        tags: ['documents à vérifier', 'bio'],
        siret: '12345678901234',
        nomExploitation: 'Horizon Verte SARL'
      },
      {
        id: 3,
        nom: 'Samuel Ndzi',
        email: 'samuel.ndzi@agrima.cm',
        telephone: '+237 699 420 921',
        role: 'ROLE_LIVREUR',
        statut: 'Actif',
        localisation: 'Douala',
        dateInscription: '27 février 2026',
        derniereActivite: 'En tournée',
        scoreConfiance: 88,
        nbSignalements: 0,
        note: 4.6,
        portefeuille: 'Livreur Express',
        tags: ['zone urbaine', 'scan QR'],
        vehicule: 'Suzuki Carry',
        plaqueImmatriculation: 'CM-ND-2024'
      },
      {
        id: 4,
        nom: 'Nadine Tchana',
        email: 'nadine.tchana@agrima.cm',
        telephone: '+237 651 332 870',
        role: 'ROLE_MODERATEUR',
        statut: 'Actif',
        localisation: 'Yaoundé',
        dateInscription: '15 janvier 2026',
        derniereActivite: 'Il y a 1 h',
        scoreConfiance: 96,
        nbSignalements: 0,
        note: 4.9,
        portefeuille: 'Staff back-office',
        tags: ['contenu', 'litiges']
      },
      {
        id: 5,
        nom: 'Marché Solidaire Mbouda',
        email: 'marchesolidaire@agrima.cm',
        telephone: '+237 681 992 120',
        role: 'ROLE_PRODUCTEUR',
        statut: 'Suspendu',
        localisation: 'Mbouda',
        dateInscription: '08 décembre 2025',
        derniereActivite: 'Suspendu depuis 2 jours',
        scoreConfiance: 42,
        nbSignalements: 5,
        note: 2.9,
        portefeuille: 'Compte vérification',
        tags: ['litige actif', 'stock incohérent']
      },
      {
        id: 6,
        nom: 'Brice Nkou',
        email: 'brice.nkou@agrima.cm',
        telephone: '+237 672 301 990',
        role: 'ROLE_CONSOMMATEUR',
        statut: 'En attente',
        localisation: 'Kribi',
        dateInscription: '18 avril 2026',
        derniereActivite: 'Nouveau compte',
        scoreConfiance: 63,
        nbSignalements: 0,
        note: 0,
        portefeuille: 'Wallet standard',
        tags: ['KYC incomplet']
      }
    ];
    if (this.profils.length > 0) {
      this.profilSelectionne = this.profils[0];
    }
  }

  profilsFiltres: ProfilAdmin[] = [];
  profilsUrgents: ProfilAdmin[] = [];
  stats: any[] = [];

  mettreAJourDonneesCalculees(): void {
    // Mise à jour de profilsFiltres
    this.profilsFiltres = this.profils
      .filter((profil) => {
        const okRole = this.filtreRoleActif === 'TOUS' || profil.role === this.filtreRoleActif;
        const okStatut = this.filtreStatutActif === 'TOUS' || profil.statut === this.filtreStatutActif;
        return okRole && okStatut;
      })
      .sort((a, b) => a.nom.localeCompare(b.nom));

    // Mise à jour de profilsUrgents
    this.profilsUrgents = this.profils.filter((profil) => profil.nbSignalements > 0 || profil.statut !== 'Actif');

    // Mise à jour de stats
    this.stats = [
      {
        label: 'Comptes actifs',
        value: this.profils.filter((p) => p.statut === 'Actif').length,
        hint: 'Temps réel',
        description: 'Profils opérationnels'
      },
      {
        label: 'Vérifications en cours',
        value: this.profils.filter((p) => p.statut === 'En attente').length,
        hint: 'KYC',
        description: 'Documents à traiter'
      },
      {
        label: 'Profils suspendus',
        value: this.profils.filter((p) => p.statut === 'Suspendu').length,
        hint: 'Sécurité',
        description: 'Comptes gelés'
      },
      {
        label: 'Score moyen',
        value: `${this.profils.length ? Math.round(this.profils.reduce((t, p) => t + (p.scoreConfiance || 0), 0) / this.profils.length) : 0}%`,
        hint: 'Confiance',
        description: 'Indice global'
      }
    ];
  }

  selectionnerProfil(profil: ProfilAdmin): void {
    this.profilSelectionne = profil;
    this.adminService.selectionnerProfil(profil);
  }

  editerProfil(profil: ProfilAdmin): void {
    this.modeCreation = false;
    this.selectionnerProfil(profil);
    this.afficherEdition = true;
  }

  ajouterProfil(): void {
    this.modeCreation = true;
    this.profilSelectionne = {
      id: 0,
      nom: '',
      email: '',
      telephone: '',
      role: 'ROLE_CONSOMMATEUR',
      statut: 'Actif',
      localisation: '',
      dateInscription: new Date().toISOString().split('T')[0],
      derniereActivite: "À l'instant",
      scoreConfiance: 100,
      nbSignalements: 0,
      note: 0,
      portefeuille: '0€',
      tags: ['Nouveau']
    };
    this.afficherEdition = true;
  }

  onProfilCree(profil: ProfilAdmin): void {
    this.profils = [profil, ...this.profils];
    this.mettreAJourDonneesCalculees();
  }

  validerProfil(): void {
    this.adminService.validerProfil(this.profilSelectionne.id, 'Approuvé').subscribe({
      next: () => {
        this.profilSelectionne.statut = 'Actif';
      }
    });
  }

  supprimerProfil(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce profil ?')) {
      this.profils = this.profils.filter(p => p.id !== id);
      this.mettreAJourDonneesCalculees();
      if (this.profilSelectionne && this.profilSelectionne.id === id) {
        if (this.profils.length > 0) {
          this.profilSelectionne = this.profils[0];
        }
      }
    }
  }

  tousSelectionnes(): boolean {
    return this.profilsFiltres.length > 0 && this.profilsSelectionnes.length === this.profilsFiltres.length;
  }

  basculerToutSelection(): void {
    if (this.tousSelectionnes()) {
      this.profilsSelectionnes = [];
    } else {
      this.profilsSelectionnes = this.profilsFiltres.map(p => p.id);
    }
  }

  estSelectionne(id: number): boolean {
    return this.profilsSelectionnes.includes(id);
  }

  basculerSelection(id: number): void {
    const index = this.profilsSelectionnes.indexOf(id);
    if (index > -1) {
      this.profilsSelectionnes.splice(index, 1);
    } else {
      this.profilsSelectionnes.push(id);
    }
  }

  supprimerSelection(): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer les ${this.profilsSelectionnes.length} profils sélectionnés ?`)) {
      this.profils = this.profils.filter(p => !this.profilsSelectionnes.includes(p.id));
      this.profilsSelectionnes = [];
      this.mettreAJourDonneesCalculees();
    }
  }

  getRoleLabel(role: RoleGestion): string {
    const labels: Record<RoleGestion, string> = {
      ROLE_CONSOMMATEUR: 'Consommateur',
      ROLE_PRODUCTEUR: 'Producteur',
      ROLE_LIVREUR: 'Livreur',
      ROLE_MODERATEUR: 'Modérateur',
      ROLE_ADMIN: 'Administrateur'
    };
    return labels[role] || role;
  }

  getStatusBadgeClass(statut: StatutGestion): string {
    const common = 'status-badge ';
    if (statut === 'Actif') return common + 'status-active';
    if (statut === 'En attente') return common + 'status-pending';
    return common + 'status-suspended';
  }

  getFilterClass(active: boolean): string {
    return active
      ? 'flex items-center justify-center gap-2 px-4 cursor-pointer bg-gray-900 text-white py-3.5 rounded-2xl font-bold text-xs hover:bg-[#008a5d] transition-all transform active:scale-95 shadow-lg'
      : 'flex items-center justify-center gap-2 px-4 cursor-pointer bg-white text-slate-500 py-3.5 rounded-2xl font-bold text-xs border border-slate-200 hover:text-emerald-700 hover:bg-emerald-50 transition-all transform active:scale-95';
  }

  getInitiales(nom: string = ''): string {
    if (!nom) {
      return '';
    }
    return nom
      .split(' ')
      .slice(0, 2)
      .map((p) => p.charAt(0).toUpperCase())
      .join('');
  }

  getNiveauRisque(profil: ProfilAdmin): string {
    const score = profil.scoreConfiance ?? 0;
    const signalements = profil.nbSignalements ?? 0;
    if (score >= 85 && signalements === 0) return '<img src="assets/icones/succes.webp" alt="point-vert" class="w-6 h-6 object-contain"> Faible';
    if (score >= 60 && signalements <= 2) return '<img src="assets/icones/warning.webp" alt="point-jaune" class="w-6 h-6 object-contain"> Modéré';
    return '<img src="assets/icones/alert.webp" alt="point-rouge" class="w-6 h-6 object-contain"> Élevé';
  }
}
