import { Component } from '@angular/core';
// import { SwUpdate } from '@angular/service-worker';
import { ApiService } from '../../../service/api/api.service';
import { NotificationService } from '../../../service/notification/notification.service';

import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Router } from '@angular/router';
import { LaboratoireService } from '../../../service/laboratoire/laboratoire.service';
declare function initialize(): any;

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  id_entreprise: string = ""
  granted: boolean = false
  loading_update=false
  constructor(public api: ApiService,public api2:LaboratoireService, public not: NotificationService, private swUpdate: SwUpdate,private router:Router) {
    this.granted = Notification.permission === "granted"
    if (swUpdate.isEnabled) {
      // Abonnez-vous aux événements de mise à jour
      this.swUpdate.versionUpdates.subscribe((event: VersionEvent) => {
        this.loading_update = false
        if (event.type === 'VERSION_READY') {
          console.log('PWA : Une nouvelle version est disponible. Chargement de la nouvelle version... event= ', event);

          // Effectuez une vérification pour éviter les rechargements infinis
          const isUpdateReloaded = localStorage.getItem('isUpdateReloaded');
          if (!isUpdateReloaded) {
            api.Swal_success("Une nouvelle mise à jour est disponible")
            localStorage.setItem('isUpdateReloaded', 'true');
            this.swUpdate.activateUpdate().then(() => {
              window.location.reload();
            });
          } else {
            api.Swal_success("Vous avez la dernière version")
          }
        } else if (event.type === 'VERSION_INSTALLATION_FAILED') {
          console.error('PWA : La mise à jour a échoué.', event);
          api.Swal_error("Echec de mise à jour. Essayez CTL + Shif + R")
        }
      });

      // Réinitialisez le stockage local après une recharge
      window.addEventListener('load', () => {
        if (localStorage.getItem('isUpdateReloaded')) {
          localStorage.removeItem('isUpdateReloaded');
        }
      });
    }
  }

  checkForUpdates(): void {
    console.log("PWA : checkForUpdates")
    // this.swUpdate.checkForUpdate();
  }

  ngOnInit(): void {
    this.id_entreprise = this.api.current_entreprise.id_entreprise
  }
  changement(event: any) {
    // this.api.sendEvent(event)
  }
  entreprise_change() {
    this.api.current_entreprise = this.api.infos.les_entreprises.filter((one: any) => one.id_entreprise == this.id_entreprise)[0]
    this.api2.current_entreprise = this.api.infos.les_entreprises.filter((one: any) => one.id_entreprise == this.id_entreprise)[0]

    this.api.save_on_local_storage("old_id_entreprise", this.id_entreprise)

    this.api.loading_get_utilisateur = true
    setTimeout(() => {
      if (this.api.current_entreprise.id_type_entreprise==1) {
        this.router.navigate(["/home/centre"]);
      }else if (this.api.current_entreprise.id_type_entreprise==2) {
        this.router.navigate(["/home/facturation"]);
      }else if (this.api.current_entreprise.id_type_entreprise==3) {
        this.router.navigate(["/home/laboratoire"]);
      }
      this.api.loading_get_utilisateur = false
    }, 500);
    this.api.custom_menu()
    setTimeout(() => {
      initialize()
    }, 1500);
  }
}
