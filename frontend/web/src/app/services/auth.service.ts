import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private utilisateurSubject = new BehaviorSubject<any>(null);
  public utilisateur$ = this.utilisateurSubject.asObservable();

  constructor(private http: HttpClient) {
    this.chargerUtilisateur();
  }

  connecter(email: string, motDePasse: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password: motDePasse }).pipe(
      tap(response => {
        const utilisateur = {
          email: response.email,
          token: response.token,
          // Le backend devrait renvoyer plus d'infos, sinon on décode le JWT ou on fait un GET /me
          role: this.extraireRoleDuToken(response.token)
        };
        this.sauvegarderUtilisateur(utilisateur);
      }),
      catchError(error => {
        console.error('Erreur de connexion', error);
        return throwError(() => new Error(error.error?.message || 'Identifiants invalides'));
      })
    );
  }

  sInscrire(donnees: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, {
      email: donnees.email,
      password: donnees.motDePasse || donnees.password
    }).pipe(
      catchError(error => {
        console.error('Erreur d\'inscription', error);
        return throwError(() => new Error(error.error?.message || 'Erreur lors de l\'inscription'));
      })
    );
  }

  seDeconnecter(): void {
    localStorage.removeItem('utilisateur');
    localStorage.removeItem('token');
    this.utilisateurSubject.next(null);
  }

  estConnecte(): boolean {
    return !!localStorage.getItem('token');
  }

  obtenirUtilisateur(): any {
    return this.utilisateurSubject.value;
  }

  // Alias pour compatibilité avec les composants
  login(email: string, motDePasse: string): Observable<any> {
    return this.connecter(email, motDePasse);
  }

  register(donnees: any): Observable<any> {
    return this.sInscrire(donnees);
  }

  getUtilisateur(): any {
    return this.obtenirUtilisateur();
  }

  logout(): void {
    this.seDeconnecter();
  }

  private chargerUtilisateur(): void {
    const utilisateur = localStorage.getItem('utilisateur');
    if (utilisateur) {
      try {
        this.utilisateurSubject.next(JSON.parse(utilisateur));
      } catch (e) {
        this.seDeconnecter();
      }
    }
  }

  private sauvegarderUtilisateur(utilisateur: any): void {
    localStorage.setItem('utilisateur', JSON.stringify(utilisateur));
    localStorage.setItem('token', utilisateur.token);
    this.utilisateurSubject.next(utilisateur);
  }

  private extraireRoleDuToken(token: string): string {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // Souvent dans 'roles' ou 'role' ou 'sub'
      if (payload.roles && payload.roles.length > 0) return payload.roles[0];
      if (payload.role) return payload.role;

      // Fallback basé sur l'email si nécessaire pour la démo,
      // mais idéalement le backend doit fournir le rôle dans le token
      if (payload.sub && payload.sub.includes('admin')) return 'ROLE_ADMIN';

      return 'ROLE_CONSOMMATEUR';
    } catch (e) {
      return 'ROLE_CONSOMMATEUR';
    }
  }
}
