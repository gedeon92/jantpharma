import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ApiService } from '../api/api.service';
export const authGuard: CanActivateFn = async (route, state) => {
  const api = inject(ApiService);
  const router = inject(Router);
  var token = await api.get_token()
  if (token != undefined && token != null) {
    console.log("Utilisateur connecté")
    await api.update_data_from_token()
    // api.custom_menu()
    return true
  } else {
    console.log("Utilisateur non connecté")
    router.navigate(['/public/login'], { queryParams: { returnUrl: state.url } });
    return false
  }
};
