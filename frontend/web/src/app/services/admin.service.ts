import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';

export interface ProfilAdmin {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  role: 'ROLE_CONSOMMATEUR' | 'ROLE_PRODUCTEUR' | 'ROLE_LIVREUR' | 'ROLE_MODERATEUR';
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
  private profilsSubject = new BehaviorSubject<ProfilAdmin[]>(this.initialiserProfils());
  public profils$ = this.profilsSubject.asObservable();

  private profilSelectionneSubject = new BehaviorSubject<ProfilAdmin | null>(null);
  public profilSelectionne$ = this.profilSelectionneSubject.asObservable();

  private actionsSubject = new BehaviorSubject<ActionModeration[]>(this.initialiserActions());
  public actions$ = this.actionsSubject.asObservable();

  constructor() {}

  // ========== DONNÉES MOCK ==========

  private initialiserProfils(): ProfilAdmin[] {
    return [
      {
        id: 1,
        nom: 'Amina Diallo',
        email: 'amina.diallo@email.com',
        telephone: '+237 677 123 456',
        role: 'ROLE_CONSOMMATEUR',
        statut: 'Actif',
        localisation: 'Douala, Cameroun',
        dateInscription: '2025-01-15',
        derniereActivite: '2026-05-20',
        scoreConfiance: 92,
        nbSignalements: 0,
        note: 4.8,
        portefeuille: '45 000 FCFA',
        tags: ['Client fidèle', 'Paiement ponctuel']
      },
      {
        id: 2,
        nom: 'Ferme Verte SARL',
        email: 'contact@fermeverte.cm',
        telephone: '+237 699 234 567',
        role: 'ROLE_PRODUCTEUR',
        statut: 'Actif',
        localisation: 'Yaoundé, Cameroun',
        dateInscription: '2025-02-10',
        derniereActivite: '2026-05-22',
        scoreConfiance: 88,
        nbSignalements: 1,
        note: 4.6,
        portefeuille: '320 000 FCFA',
        tags: ['Bio certifié', 'Producteur vérifié'],
        nomExploitation: 'Ferme Verte SARL',
        certifications: ['AB Bio', 'GlobalG.A.P']
      },
      {
        id: 3,
        nom: 'Jean-Pierre Mvondo',
        email: 'jp.mvondo@email.com',
        telephone: '+237 655 345 678',
        role: 'ROLE_LIVREUR',
        statut: 'En attente',
        localisation: 'Douala, Cameroun',
        dateInscription: '2026-04-01',
        derniereActivite: '2026-05-18',
        scoreConfiance: 65,
        nbSignalements: 0,
        note: 4.2,
        portefeuille: '12 500 FCFA',
        tags: ['Nouveau livreur'],
        vehicule: 'Moto',
        plaqueImmatriculation: 'LT-4521-CA'
      },
      {
        id: 4,
        nom: 'Marché Frais SA',
        email: 'info@marchefrais.cm',
        telephone: '+237 688 456 789',
        role: 'ROLE_PRODUCTEUR',
        statut: 'Suspendu',
        localisation: 'Bafoussam, Cameroun',
        dateInscription: '2024-11-20',
        derniereActivite: '2026-04-30',
        scoreConfiance: 42,
        nbSignalements: 4,
        note: 3.1,
        portefeuille: '0 FCFA',
        tags: ['Signalé', 'Sous surveillance']
      },
      {
        id: 5,
        nom: 'Christelle Biya',
        email: 'c.biya@email.com',
        telephone: '+237 677 567 890',
        role: 'ROLE_CONSOMMATEUR',
        statut: 'Actif',
        localisation: 'Yaoundé, Cameroun',
        dateInscription: '2025-06-01',
        derniereActivite: '2026-05-21',
        scoreConfiance: 78,
        nbSignalements: 0,
        note: 4.5,
        portefeuille: '85 000 FCFA',
        tags: ['Acheteur régulier']
      }
    ];
  }

  private initialiserActions(): ActionModeration[] {
    return [
      {
        id: 1,
        profilId: 4,
        type: 'SUSPENSION',
        description: 'Suspension suite à plusieurs signalements de produits non conformes',
        raison: 'Produits non conformes aux descriptions',
        dateAction: '2026-04-30',
        statut: 'EFFECTUEE'
      },
      {
        id: 2,
        profilId: 2,
        type: 'AVERTISSEMENT',
        description: 'Avertissement pour retard de livraison répété',
        raison: 'Délais de livraison non respectés',
        dateAction: '2026-05-10',
        statut: 'EFFECTUEE'
      },
      {
        id: 3,
        profilId: 3,
        type: 'VALIDATION',
        description: 'Validation en attente du profil livreur',
        raison: 'Nouveau livreur à valider',
        dateAction: '2026-04-01',
        statut: 'EN_ATTENTE'
      }
    ];
  }

  // ========== GESTION DES PROFILS ==========

  /**
   * Charge tous les profils (mock)
   */
  chargerProfils(): void {
    // Données déjà initialisées — aucun appel réseau
  }

  /**
   * Récupère un profil spécifique
   */
  obtenirProfil(id: number): Observable<ProfilAdmin> {
    const profil = this.profilsSubject.value.find(p => p.id === id)!;
    return of(profil);
  }

  /**
   * Récupère les profils avec filtrage
   */
  obtenirProfilsFiltres(role?: string, statut?: string): Observable<ProfilAdmin[]> {
    let profils = this.profilsSubject.value;
    if (role) profils = profils.filter(p => p.role === role);
    if (statut) profils = profils.filter(p => p.statut === statut);
    return of(profils);
  }

  /**
   * Récupère les profils urgents (signalements élevés ou suspendus)
   */
  obtenirProfilsUrgents(): Observable<ProfilAdmin[]> {
    const urgents = this.profilsSubject.value.filter(
      p => p.nbSignalements >= 2 || p.statut === 'Suspendu'
    );
    return of(urgents);
  }

  /**
   * Sélectionne un profil pour affichage
   */
  selectionnerProfil(profil: ProfilAdmin): void {
    this.profilSelectionneSubject.next(profil);
  }

  /**
   * Récupère les détails d'un consommateur
   */
  obtenirConsommateur(id: number): Observable<any> {
    return this.obtenirProfil(id);
  }

  /**
   * Récupère les détails d'un producteur
   */
  obtenirProducteur(id: number): Observable<any> {
    return this.obtenirProfil(id);
  }

  /**
   * Récupère les détails d'un livreur
   */
  obtenirLivreur(id: number): Observable<any> {
    return this.obtenirProfil(id);
  }

  /**
   * Met à jour un profil
   */
  mettreAJourProfil(id: number, donnees: Partial<ProfilAdmin>): Observable<ProfilAdmin> {
    const profils = this.profilsSubject.value.map(p =>
      p.id === id ? { ...p, ...donnees } : p
    );
    this.profilsSubject.next(profils);
    const updated = profils.find(p => p.id === id)!;
    return of(updated);
  }

  /**
   * Supprime un profil
   */
  supprimerProfil(id: number): Observable<void> {
    const profils = this.profilsSubject.value.filter(p => p.id !== id);
    this.profilsSubject.next(profils);
    return of(void 0);
  }

  // ========== ACTIONS DE MODERATION ==========

  /**
   * Valide un profil
   */
  validerProfil(id: number, raison: string): Observable<ProfilAdmin> {
    return this.mettreAJourProfil(id, { statut: 'Actif' });
  }

  /**
   * Suspend temporairement un profil
   */
  suspendreTemporairement(id: number, duree: number, raison: string): Observable<ProfilAdmin> {
    return this.mettreAJourProfil(id, { statut: 'Suspendu' });
  }

  /**
   * Réactive un profil
   */
  reactiverProfil(id: number): Observable<ProfilAdmin> {
    return this.mettreAJourProfil(id, { statut: 'Actif' });
  }

  /**
   * Ajoute un avertissement
   */
  ajouterAvertissement(id: number, raison: string, details: string): Observable<ActionModeration> {
    const action: ActionModeration = {
      id: Date.now(),
      profilId: id,
      type: 'AVERTISSEMENT',
      description: details,
      raison,
      dateAction: new Date().toISOString().split('T')[0],
      statut: 'EFFECTUEE'
    };
    this.actionsSubject.next([action, ...this.actionsSubject.value]);
    return of(action);
  }

  /**
   * Bloque définitivement un profil
   */
  bloquerProfil(id: number, raison: string): Observable<ProfilAdmin> {
    return this.mettreAJourProfil(id, { statut: 'Suspendu' });
  }

  /**
   * Envoie un message au profil (simulé)
   */
  envoyerMessage(id: number, sujet: string, contenu: string): Observable<any> {
    return of({ success: true, message: 'Message envoyé (simulation)' });
  }

  // ========== GESTION DES ROLES ==========

  /**
   * Assigne un rôle à un utilisateur
   */
  assignerRole(userId: number, nouveauRole: string): Observable<ProfilAdmin> {
    return this.mettreAJourProfil(userId, { role: nouveauRole as ProfilAdmin['role'] });
  }

  /**
   * Retire un rôle à un utilisateur (réinitialise à consommateur)
   */
  retirerRole(userId: number, role: string): Observable<ProfilAdmin> {
    return this.mettreAJourProfil(userId, { role: 'ROLE_CONSOMMATEUR' });
  }

  // ========== ANALYTICS ET RAPPORTS ==========

  /**
   * Génère un rapport de modération (mock)
   */
  genererRapportModeration(dateDebut: string, dateFin: string): Observable<RapportModeration> {
    const profils = this.profilsSubject.value;
    const rapport: RapportModeration = {
      dateDebut,
      dateFin,
      totalProfils: profils.length,
      actifs: profils.filter(p => p.statut === 'Actif').length,
      suspendus: profils.filter(p => p.statut === 'Suspendu').length,
      enAttente: profils.filter(p => p.statut === 'En attente').length,
      scoreConfiantMoyen: Math.round(
        profils.reduce((sum, p) => sum + p.scoreConfiance, 0) / profils.length
      ),
      signalementsTotaux: profils.reduce((sum, p) => sum + p.nbSignalements, 0),
      actionsEffectuees: this.actionsSubject.value.filter(a => a.statut === 'EFFECTUEE').length
    };
    return of(rapport);
  }

  /**
   * Récupère les statistiques globales (mock)
   */
  obtenirStatistiques(): Observable<any> {
    const profils = this.profilsSubject.value;
    return of({
      totalUtilisateurs: profils.length,
      actifs: profils.filter(p => p.statut === 'Actif').length,
      enAttente: profils.filter(p => p.statut === 'En attente').length,
      suspendus: profils.filter(p => p.statut === 'Suspendu').length,
      signalements: profils.reduce((sum, p) => sum + p.nbSignalements, 0)
    });
  }

  /**
   * Récupère l'historique des actions d'un profil
   */
  obtenirHistoriqueActions(profilId: number): Observable<ActionModeration[]> {
    const actions = this.actionsSubject.value.filter(a => a.profilId === profilId);
    return of(actions);
  }

  /**
   * Récupère les actions de modération en attente
   */
  obtenirActionsEnAttente(): Observable<ActionModeration[]> {
    const enAttente = this.actionsSubject.value.filter(a => a.statut === 'EN_ATTENTE');
    return of(enAttente);
  }

  /**
   * Approuve une action de modération
   */
  approuverAction(actionId: number): Observable<ActionModeration> {
    const actions = this.actionsSubject.value.map(a =>
      a.id === actionId ? { ...a, statut: 'EFFECTUEE' as const } : a
    );
    this.actionsSubject.next(actions);
    return of(actions.find(a => a.id === actionId)!);
  }

  /**
   * Rejette une action de modération
   */
  rejeterAction(actionId: number, raison: string): Observable<ActionModeration> {
    const actions = this.actionsSubject.value.map(a =>
      a.id === actionId ? { ...a, statut: 'REJETEE' as const } : a
    );
    this.actionsSubject.next(actions);
    return of(actions.find(a => a.id === actionId)!);
  }

  // ========== UTILITAIRES ==========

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
