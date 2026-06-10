import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router
} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.authService.utilisateur$.pipe(
      take(1),
      map(user => {
        const isAuth = !!user;
        if (!isAuth) {
          this.router.navigate(['/connexion'], { queryParams: { returnUrl: state.url } });
          return false;
        }

        const requiredRoles = route.data['roles'] as Array<string>;
        if (requiredRoles && !requiredRoles.some(role => user.role === role || user.roles?.includes(role))) {
            // Un peu de souplesse pour ROLE_ADMIN vs ROLE_MODERATEUR selon les endpoints
            if (requiredRoles.includes('ROLE_ADMIN') && user.role === 'ROLE_ADMIN') return true;
            if (requiredRoles.includes('ROLE_MODERATEUR') && user.role === 'ROLE_MODERATEUR') return true;
            if (requiredRoles.includes('ROLE_PRODUCTEUR') && user.role === 'ROLE_PRODUCTEUR') return true;
            if (requiredRoles.includes('ROLE_LIVREUR') && user.role === 'ROLE_LIVREUR') return true;

            this.router.navigate(['/']);
            return false;
        }

        return true;
      })
    );
  }
}
