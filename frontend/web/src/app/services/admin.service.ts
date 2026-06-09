import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface ProfilAdmin {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  role: 'ROLE_CONSOMMATEUR' | 'ROLE_PRODUCTEUR' | 'ROLE_LIVREUR' | 'ROLE_MODERATEUR' | 'ROLE_ADMIN';
  statut: 'Actif' | 'En attente' | 'Suspendu';
  localisation: string;
  dateInscription: string;
  derniereActivite: string;
  scoreConfiance: number;
  nbSignalements: number;
  note: number;
  portefeuille: string;
  tags: string[];
  // Champs additionnels
  motDePasse?: string;
  siret?: string;
  nomExploitation?: string;
  certifications?: string[];
  vehicule?: string;
  plaqueImmatriculation?: string;
  adresse?: string;
  codePostal?: string;
  ville?: string;
}

export interface ActionModeration {
  id: number;
  profilId: number;
  type: 'SUSPENSION' | 'AVERTISSEMENT' | 'VALIDATION' | 'CONTACT' | 'BLOCAGE';
  description: string;
  raison: string;
  dateAction: string;
  moderateurId?: number;
  statut: 'EFFECTUEE' | 'EN_ATTENTE' | 'REJETEE';
}

export interface RapportModeration {
  dateDebut: string;
  dateFin: string;
  totalProfils: number;
  actifs: number;
  suspendus: number;
  enAttente: number;
  scoreConfiantMoyen: number;
  signalementsTotaux: number;
  actionsEffectuees: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admin`;

  private profilsSubject = new BehaviorSubject<ProfilAdmin[]>([]);
  public profils$ = this.profilsSubject.asObservable();

  private profilSelectionneSubject = new BehaviorSubject<ProfilAdmin | null>(null);
  public profilSelectionne$ = this.profilSelectionneSubject.asObservable();

  private actionsSubject = new BehaviorSubject<ActionModeration[]>([]);
  public actions$ = this.actionsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ========== GESTION DES PROFILS ==========

  /**
   * Charge tous les profils depuis le backend
   */
  chargerProfils(role?: string, statut?: string): void {
    let params = new HttpParams();
    if (role && role !== 'TOUS') params = params.set('role', role);
    if (statut && statut !== 'TOUS') params = params.set('statut', statut);

    this.http.get<any>(`${this.apiUrl}/profils`, { params }).subscribe({
      next: (response) => {
        // Le backend renvoie une Page, on extrait le contenu
        const profils = response.content || response;
        this.profilsSubject.next(profils);
      },
      error: (err) => console.error('Erreur lors du chargement des profils', err)
    });
  }

  /**
   * Récupère un profil spécifique
   */
  obtenirProfil(id: number): Observable<ProfilAdmin> {
    return this.http.get<ProfilAdmin>(`${this.apiUrl}/profils/${id}`);
  }

  /**
   * Récupère les profils avec filtrage
   */
  obtenirProfilsFiltres(role?: string, statut?: string): Observable<ProfilAdmin[]> {
    let params = new HttpParams();
    if (role && role !== 'TOUS') params = params.set('role', role);
    if (statut && statut !== 'TOUS') params = params.set('statut', statut);

    return this.http.get<any>(`${this.apiUrl}/profils`, { params }).pipe(
      map(response => response.content || response)
    );
  }

  /**
   * Récupère les profils urgents
   */
  obtenirProfilsUrgents(): Observable<ProfilAdmin[]> {
    return this.http.get<ProfilAdmin[]>(`${this.apiUrl}/profils/urgents`);
  }

  /**
   * Sélectionne un profil pour affichage
   */
  selectionnerProfil(profil: ProfilAdmin): void {
    this.profilSelectionneSubject.next(profil);
  }

  /**
   * Met à jour un profil
   */
  mettreAJourProfil(id: number, donnees: Partial<ProfilAdmin>): Observable<ProfilAdmin> {
    return this.http.put<ProfilAdmin>(`${this.apiUrl}/profils/${id}`, donnees).pipe(
      tap(updated => {
        const profils = this.profilsSubject.value.map(p => p.id === id ? updated : p);
        this.profilsSubject.next(profils);
        if (this.profilSelectionneSubject.value?.id === id) {
          this.profilSelectionneSubject.next(updated);
        }
      })
    );
  }

  /**
   * Supprime un profil
   */
  supprimerProfil(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/profils/${id}`).pipe(
      tap(() => {
        const profils = this.profilsSubject.value.filter(p => p.id !== id);
        this.profilsSubject.next(profils);
        if (this.profilSelectionneSubject.value?.id === id) {
          this.profilSelectionneSubject.next(null);
        }
      })
    );
  }

  // ========== ACTIONS DE MODERATION ==========

  /**
   * Valide un profil
   */
  validerProfil(id: number, raison: string): Observable<ProfilAdmin> {
    return this.http.post<ProfilAdmin>(`${this.apiUrl}/profils/${id}/valider`, { raison }).pipe(
      tap(updated => this.mettreAJourEtatLocal(updated))
    );
  }

  /**
   * Suspend temporairement un profil
   */
  suspendreTemporairement(id: number, duree: number, raison: string): Observable<ProfilAdmin> {
    return this.http.post<ProfilAdmin>(`${this.apiUrl}/profils/${id}/suspendre-temp`, { duree, raison }).pipe(
      tap(updated => this.mettreAJourEtatLocal(updated))
    );
  }

  /**
   * Réactive un profil
   */
  reactiverProfil(id: number): Observable<ProfilAdmin> {
    return this.http.post<ProfilAdmin>(`${this.apiUrl}/profils/${id}/reactiver`, {}).pipe(
      tap(updated => this.mettreAJourEtatLocal(updated))
    );
  }

  /**
   * Ajoute un avertissement
   */
  ajouterAvertissement(id: number, raison: string, details: string): Observable<ActionModeration> {
    return this.http.post<ActionModeration>(`${this.apiUrl}/profils/${id}/avertir`, { raison, details }).pipe(
      tap(action => {
        this.actionsSubject.next([action, ...this.actionsSubject.value]);
      })
    );
  }

  /**
   * Bloque définitivement un profil
   */
  bloquerProfil(id: number, raison: string): Observable<ProfilAdmin> {
    return this.http.post<ProfilAdmin>(`${this.apiUrl}/profils/${id}/bloquer`, { raison }).pipe(
      tap(updated => this.mettreAJourEtatLocal(updated))
    );
  }

  /**
   * Envoie un message au profil
   */
  envoyerMessage(id: number, sujet: string, contenu: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/profils/${id}/message`, { sujet, contenu });
  }

  // ========== GESTION DES ROLES ==========

  /**
   * Assigne un rôle à un utilisateur
   */
  assignerRole(userId: number, nouveauRole: string): Observable<ProfilAdmin> {
    return this.http.post<ProfilAdmin>(`${this.apiUrl}/utilisateurs/${userId}/role`, { role: nouveauRole }).pipe(
      tap(updated => this.mettreAJourEtatLocal(updated))
    );
  }

  /**
   * Retire un rôle à un utilisateur
   */
  retirerRole(userId: number, role: string): Observable<ProfilAdmin> {
    return this.http.delete<ProfilAdmin>(`${this.apiUrl}/utilisateurs/${userId}/role/${role}`).pipe(
      tap(updated => this.mettreAJourEtatLocal(updated))
    );
  }

  obtenirLivreur(id: number): Observable<any> {
    return this.obtenirProfil(id);
  }

  obtenirProducteur(id: number): Observable<any> {
    return this.obtenirProfil(id);
  }

  obtenirConsommateur(id: number): Observable<any> {
    return this.obtenirProfil(id);
  }

  // ========== ANALYTICS ET RAPPORTS ==========

  /**
   * Génère un rapport de modération
   */
  genererRapportModeration(dateDebut: string, dateFin: string): Observable<RapportModeration> {
    const params = new HttpParams().set('dateDebut', dateDebut).set('dateFin', dateFin);
    return this.http.get<RapportModeration>(`${this.apiUrl}/rapports/moderation`, { params });
  }

  /**
   * Récupère les statistiques globales
   */
  obtenirStatistiques(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/statistiques`);
  }

  /**
   * Récupère l'historique des actions d'un profil
   */
  obtenirHistoriqueActions(profilId: number): Observable<ActionModeration[]> {
    return this.http.get<ActionModeration[]>(`${this.apiUrl}/profils/${profilId}/historique-actions`);
  }

  /**
   * Récupère les actions de modération en attente
   */
  obtenirActionsEnAttente(): Observable<ActionModeration[]> {
    return this.http.get<ActionModeration[]>(`${this.apiUrl}/actions/en-attente`);
  }

  /**
   * Approuve une action de modération
   */
  approuverAction(actionId: number): Observable<ActionModeration> {
    return this.http.post<ActionModeration>(`${this.apiUrl}/actions/${actionId}/approuver`, {}).pipe(
      tap(updatedAction => {
        const actions = this.actionsSubject.value.map(a => a.id === actionId ? updatedAction : a);
        this.actionsSubject.next(actions);
      })
    );
  }

  /**
   * Rejette une action de modération
   */
  rejeterAction(actionId: number, raison: string): Observable<ActionModeration> {
    return this.http.post<ActionModeration>(`${this.apiUrl}/actions/${actionId}/rejeter`, { raison }).pipe(
      tap(updatedAction => {
        const actions = this.actionsSubject.value.map(a => a.id === actionId ? updatedAction : a);
        this.actionsSubject.next(actions);
      })
    );
  }

  // ========== UTILITAIRES ==========

  private mettreAJourEtatLocal(updated: ProfilAdmin): void {
    const profils = this.profilsSubject.value.map(p => p.id === updated.id ? updated : p);
    this.profilsSubject.next(profils);
    if (this.profilSelectionneSubject.value?.id === updated.id) {
      this.profilSelectionneSubject.next(updated);
    }
  }

  /**
   * Calcule le niveau de risque d'un profil
   */
  calculerNiveauRisque(profil: ProfilAdmin): 'Faible' | 'Modéré' | 'Élevé' {
    if (profil.scoreConfiance >= 85 && profil.nbSignalements === 0) return 'Faible';
    if (profil.scoreConfiance >= 60 && profil.nbSignalements <= 2) return 'Modéré';
    return 'Élevé';
  }

  /**
   * Extrait les initiales d'un nom
   */
  extraireInitiales(nom: string): string {
    if (!nom) return '';
    return nom
      .split(' ')
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  /**
   * Formate une date
   */
  formaterDate(date: string | Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
