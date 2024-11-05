import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService } from '../service/api/api.service';

@Injectable({
  providedIn: 'root'
})
export class AccesService {

  constructor(private api: ApiService, private router: Router) { }
  canActivate(
    route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const acces_requis = route.data['acces_requis'];
    //console.log("acces_requis= ", acces_requis)
    // Vérifiez les privilèges de l'utilisateur ici
    if (this.api.can(acces_requis)) {
      return true;
    } else {
      // Redirigez vers une page d'accès refusé ou une autre page en cas de privilèges insuffisants
      this.router.navigate(['/access-denied'], { queryParams: { returnUrl: this.router.url } });
      return false;
    }
  }
}
