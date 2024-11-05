import { Component } from '@angular/core';
// import { SwUpdate } from '@angular/service-worker';
import { ApiService } from '../../../service/api/api.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  id_entreprise: string = ""
  constructor(public api: ApiService) {
    // constructor(public api: ApiService,private swUpdate: SwUpdate) {
    // if (swUpdate.isEnabled) {
    //   this.swUpdate.available.subscribe(event => {
    //     console.log('PWA : Une nouvelle version est disponible. Chargement de la nouvelle version...');
    //     this.swUpdate.activateUpdate().then(() => document.location.reload());
    //   });
    // }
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

    this.api.save_on_local_storage("old_id_entreprise", this.id_entreprise)

    this.api.loading_get_utilisateur = true
    setTimeout(() => {
      this.api.loading_get_utilisateur = false
    }, 500);
    this.api.custom_menu()
    // custom menu


    //
  }
}
