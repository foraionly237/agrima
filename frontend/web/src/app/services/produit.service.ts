import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Produit, Categorie } from '../models/index';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = `${environment.apiUrl}/products`;
  private categoriesUrl = `${environment.apiUrl}/categories`;

  private produitsSubject = new BehaviorSubject<Produit[]>([]);
  public produits$ = this.produitsSubject.asObservable();

  constructor(private http: HttpClient) {}

  obtenirTousProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiUrl).pipe(
      map(produits => {
        this.produitsSubject.next(produits);
        return produits;
      })
    );
  }

  obtenirProduitParId(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.apiUrl}/${id}`);
  }

  rechercherProduits(terme: string): Observable<Produit[]> {
    const params = new HttpParams().set('query', terme);
    return this.http.get<Produit[]>(`${this.apiUrl}/search`, { params });
  }

  filtrerParCategorie(categorie: string): Observable<Produit[]> {
    const params = new HttpParams().set('category', categorie);
    return this.http.get<Produit[]>(`${this.apiUrl}/filter`, { params });
  }

  obtenirCategories(): Observable<Categorie[]> {
    return this.http.get<Categorie[]>(this.categoriesUrl);
  }

  obtenirProduitsPopulaires(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/popular`);
  }

  obtenirProduitsEnReduction(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/on-sale`);
  }

  obtenirProduitsParVendeur(vendeur: string): Observable<Produit[]> {
    const params = new HttpParams().set('vendor', vendeur);
    return this.http.get<Produit[]>(`${this.apiUrl}/by-vendor`, { params });
  }

  obtenirVendeurParNom(nom: string): Observable<any> {
    // Supposons qu'il y a un endpoint pour obtenir les détails du vendeur par son nom
    return this.http.get<any>(`${environment.apiUrl}/users/vendors/${nom}`);
  }
}
