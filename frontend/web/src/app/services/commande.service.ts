import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Commande } from '../models/index';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private apiUrl = `${environment.apiUrl}/orders`;
  
  private commandesSubject = new BehaviorSubject<Commande[]>([]);
  public commandes$ = this.commandesSubject.asObservable();

  constructor(private http: HttpClient) {}

  obtenirMesCommandes(): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiUrl}/my-orders`).pipe(
      tap(commandes => this.commandesSubject.next(commandes))
    );
  }

  getCommandes(): Observable<Commande[]> {
    return this.obtenirMesCommandes();
  }

  creerCommande(commande: Commande): Observable<Commande> {
    return this.http.post<Commande>(this.apiUrl, commande).pipe(
      tap(newOrder => {
        const current = this.commandesSubject.value;
        this.commandesSubject.next([newOrder, ...current]);
      })
    );
  }

  suivreCommande(numero: string): Observable<Commande> {
    return this.http.get<Commande>(`${this.apiUrl}/track/${numero}`);
  }

  mettreAJourStatut(numero: string, statut: string): Observable<Commande> {
    return this.http.patch<Commande>(`${this.apiUrl}/${numero}/status`, { statut }).pipe(
      tap(updated => {
        const current = this.commandesSubject.value;
        const updatedList = current.map(c => c.numero === numero ? updated : c);
        this.commandesSubject.next(updatedList);
      })
    );
  }
}
