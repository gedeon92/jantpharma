import { Component, Input, input, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { OuvertureComponent } from './ouverture/ouverture.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../service/api/api.service';
import { MenuItem, MessageService } from 'primeng/api';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToastModule } from 'primeng/toast';
import { ClotureComponent } from './cloture/cloture.component';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { AddPvCaisseComponent } from './add-pv-caisse/add-pv-caisse.component';
import { DetailsPvCaisseComponent } from './details-pv-caisse/details-pv-caisse.component';
import { AddCaisseDepenseComponent } from '../caisse-depense/add-caisse-depense/add-caisse-depense.component';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-pv-caisse-2',
  standalone: true,
  imports: [ButtonModule, SplitButtonModule, ToastModule, CommonModule, NgApexchartsModule, FormsModule],
  templateUrl: './pv-caisse-2.component.html',
  styleUrl: './pv-caisse-2.component.scss',
  providers: [MessageService]
})
export class PvCaisse2Component implements OnInit {
  loading_get_caisse_pv_caisse_2 = false
  les_caisse_pv_caisse_2s: any[] = []
  loading_get_accompte = false
  les_accomptes: any[] = []
  chartOptions: any
  mode_current: any
  current_pv: any;
  date = moment().format("YYYY-MM-DD");
  les_mode_de_paiements: any[] = []
  vendeurs: any = [];
  selected_vendeur_id: any = "";
  actions: MenuItem[] = [
    { label: 'Clôturer la caisse', icon: 'pi pi-lock' },
    { label: 'Voir', icon: 'pi pi-eye', command: () => this.view() },
    { label: 'Valider', icon: 'pi pi-check', command: () => this.validate() },
    { label: 'Vérifier', icon: 'pi pi-search', command: () => this.verify() },
    { label: 'Modifier', icon: 'pi pi-pencil', command: () => this.modify() }
  ];
  stats = {
    total_encaissement: 0,
    total_en_caisse: 0,
    fond_de_caisse: 0,
    total_depense: 0
  }
  les_depenses: any[] = [];
  getActionsForItem(item: any): MenuItem[] {
    return this.actions.map(action => ({ ...action, data: item }));
  }


  constructor(private modalService: NgbModal, public api: ApiService, private messageService: MessageService) {

  }
  ngOnInit(): void {
    if (this.api.current_entreprise.id_privilege == 9) {
      this.selected_vendeur_id = this.api.current_entreprise.id_utilisateur;
      // this.changed_vendeur();
    }
    // this.get_caisse_pv_caisse_2()
    this.get_accompte()
  }
  // get_caisse_pv_caisse_2() {
  //   this.loading_get_caisse_pv_caisse_2 = true;
  //   this.api.taf_post("caisse_pv_caisse_2/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
  //     if (reponse.status) {
  //       // vente par vendeur
  //       this.les_caisse_pv_caisse_2s = ((this.api.current_entreprise.id_privilege == 9) ? reponse.data.les_caisse_pv_caisse_2s.filter((one: any) => one.id_utilisateur == this.api.current_entreprise.id_utilisateur) : reponse.data.les_caisse_pv_caisse_2s);
  //       this.vendeurs = reponse.data.les_utilisateurs;
  //       // this.les_caisse_pv_caisse_2s = reponse.data
  //       this.get_accompte()
  //       console.log("Opération effectuée avec succés sur la table caisse_pv_caisse_2. Réponse= ", reponse);
  //     } else {
  //       console.log("L'opération sur la table caisse_pv_caisse_2 a échoué. Réponse= ", reponse);
  //       this.api.Swal_error("L'opération a echoué");
  //     }
  //     this.loading_get_caisse_pv_caisse_2 = false;
  //   }, (error: any) => {
  //     this.loading_get_caisse_pv_caisse_2 = false;
  //   })
  // }
  openModal_add_caisse_pv_caisse_2() {
    if (!(this.les_caisse_pv_caisse_2s[0]?.cloturer) && (this.les_caisse_pv_caisse_2s.length > 0)) {
      this.api.Swal_info("Veuillez clôturer la derniere session");
      return;
    }
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(OuvertureComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_caisse_pv_caisse_2()
        this.get_accompte()
      } else {

      }
    })
  }
  openModal_add_caisse_depense() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddCaisseDepenseComponent, { ...options, backdrop: 'static' })
    modalRef.componentInstance.session_courante_id = this.les_caisse_pv_caisse_2s[0].id_caisse_pv_caisse_2;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_caisse_pv_caisse_2()
        this.get_accompte()
      } else {

      }
    })
  }
  onActionClick() {
    this.messageService.add({ severity: 'info', summary: 'Action', detail: 'Button clicked' });
  }

  view() {
    this.messageService.add({ severity: 'info', summary: 'Voir', detail: 'Viewing item' });
  }

  validate() {
    this.messageService.add({ severity: 'success', summary: 'Valider', detail: 'Item validated' });
  }

  verify() {
    this.messageService.add({ severity: 'warn', summary: 'Vérifier', detail: 'Verification in progress' });
  }

  modify() {
    this.messageService.add({ severity: 'info', summary: 'Modifier', detail: 'Item modified' });
  }

  openModal_cloture_caisse_pv_caisse_2(one_caisse_pv_caisse_2: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddPvCaisseComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_pv = one_caisse_pv_caisse_2;
    modalRef.componentInstance.les_modes_de_paiements = this.les_mode_de_paiements;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_caisse_pv_caisse_2()
        this.get_accompte()
      } else {

      }
    })
  }
  openModal_voir_caisse_pv_caisse_2(one_caisse_pv_caisse_2: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailsPvCaisseComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_pv_caisse = one_caisse_pv_caisse_2;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_caisse_pv_caisse_2()
        this.get_accompte()
      } else {

      }
    })
  }

  date_change(date: any,id_utilisateur:any) {
    console.warn(date)
    if (id_utilisateur) {
      this.selected_vendeur_id=id_utilisateur
    }
    this.date = date;
    this.get_accompte();
  }
  get_accompte() {
    let params: any = {
      id_entreprise: this.api.current_entreprise.id_entreprise,
      date_heure: this.date,
    };
    if (this.selected_vendeur_id) {
      params.id_utilisateur = this.selected_vendeur_id;
    }
    // if (this.api.current_entreprise.id_privilege != 5 && this.api.current_entreprise.id_privilege != 1) {
    //   params.id_utilisateur = this.api.current_entreprise.id_utilisateur;
    // }

    this.loading_get_accompte = true;

    this.api.taf_post("caisse_pv_caisse_2/get_form_details_2", params, (reponse: any) => {
      if (reponse.status) {
        this.les_accomptes = reponse.data.les_acomptes;
        this.les_mode_de_paiements = reponse.data.les_mode_de_paiements;

        this.les_caisse_pv_caisse_2s = ((this.api.current_entreprise.id_privilege == 9) ? reponse.data.les_caisse_pv_caisse_2s.filter((one: any) => one.id_utilisateur == this.api.current_entreprise.id_utilisateur) : reponse.data.les_caisse_pv_caisse_2s);
        this.vendeurs = reponse.data.les_utilisateurs;

        this.les_depenses = ((this.api.current_entreprise.id_privilege == 9) ? reponse.data.les_depenses.filter((one: any) => one.id_utilisateur == this.api.current_entreprise.id_utilisateur) : reponse.data.les_depenses);
        // this.filter_by_vendeur();
        this.filtrerEtAdapterParVendeur()
        console.log("les_accomptes", this.les_accomptes)
        console.log("les_mode_de_paiements", this.les_mode_de_paiements);
        console.log("Opération effectuée avec succès sur la table accompte. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table accompte a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a échoué");
      }

      this.loading_get_accompte = false;
    }, (error: any) => {
      console.error("Erreur réseau ou API :", error);
      this.loading_get_accompte = false;
    });
  }

  // filter_by_vendeur() {
  //   let donnees = [];
  //   if (this.selected_vendeur_id) {
  //     donnees = this.les_mode_de_paiements
  //     this.les_depenses = this.les_depenses.filter((one: any) => one.id_utilisateur == this.selected_vendeur_id);
  //     this.current_pv = this.les_caisse_pv_caisse_2s?.find((one: any) => one.id_utilisateur==this.selected_vendeur_id)
  //     // this.les_caisse_pv_caisse_2s=this.les_caisse_pv_caisse_2s.find((one: any) => one.id_utilisateur==this.selected_vendeur_id);
  //   } else {
  //     donnees = Object.assign([], this.les_mode_de_paiements);
  //   }
  //   this.les_mode_de_paiements = this.les_mode_de_paiements.map((one: any) => {
  //     one.les_accomptes = this.les_accomptes.filter((un: any) => +un.id_mode_de_paiement == +one.id_mode_de_paiement);
  //     return one;
  //   });

  //   this.les_mode_de_paiements.map((one: any) => {
  //     one.somme_theorique = one.les_accomptes?.reduce((prev: number, actu: any) => {
  //       return prev + (+actu.montant || 0); // Ajout d'une valeur par défaut
  //     }, 0);
  //     return one;
  //   });
  //   this.current_pv = this.les_caisse_pv_caisse_2s?.find((one: any) => one.jour === this.date)
  //   this.calcul_statistique(this.les_mode_de_paiements);
  //   this.createChart(this.les_mode_de_paiements);
  //   this.mode_current = this.les_mode_de_paiements[0];
  // }
  createChart(les_mode_de_paiements: any[]) {
    const labels = les_mode_de_paiements.map(mode => mode.libelle);
    const data = les_mode_de_paiements.map(mode => mode.somme_theorique);

    this.chartOptions = {
      chart: {
        type: 'pie',
        height: 350
      },
      series: data, // Data for the pie chart
      labels: labels, // Labels for the slices
      colors: ['#546E7A', '#33B2DF', '#FF5733', '#FFC300', '#DAF7A6'], // Five colors
      title: {
        text: 'Graphique des Modes de Paiement',
        align: 'left'
      },
      dataLabels: {
        enabled: true
      }
    };
  }
  // calcul_statistique(data: any[]) {
  //   this.stats.total_encaissement = data?.reduce((prev: number, actu: any) => {
  //     return prev + +actu.somme_theorique
  //   }, 0)
  //   // this.current_pv = this.les_caisse_pv_caisse_2s?.find((one: any) => one.jour === this.date)
  //   this.stats.fond_de_caisse = this.current_pv?.fond_de_caisse || 0
  //   let mode_espece = data?.find((one: any) => +one.id_mode_de_paiement === 1)
  //   console.log("mode_espece", this.current_pv)
  //   // this.stats.total_en_caisse = (+this.stats.fond_de_caisse + +mode_espece.somme_theorique) || 0
  //   this.stats.total_en_caisse = data?.reduce((prev: number, actu: any) => {
  //     return prev + +actu.somme_theorique
  //   }, 0)
  //   this.stats.total_en_caisse += +this.stats.fond_de_caisse;
  //   this.stats.total_depense = this.les_depenses.reduce((sum, dep) => sum + (dep.montant || 0), 0)
  // }
  clique_mode_current(one: any) {
    this.mode_current = one
  }

  filtrerEtAdapterParVendeur() {
    // Si un vendeur est sélectionné, on filtre les données selon lui
    if (this.selected_vendeur_id) {
      this.les_depenses = this.les_depenses.filter(
        (dep: any) => dep.id_utilisateur == this.selected_vendeur_id
      );

      this.current_pv = this.les_caisse_pv_caisse_2s?.find(
        (pv: any) => pv.id_utilisateur == this.selected_vendeur_id && pv.jour === this.date
      );
    } else {
      // Si pas de vendeur sélectionné, on récupère la caisse du jour seulement
      this.current_pv = this.les_caisse_pv_caisse_2s?.find(
        (pv: any) => pv.jour === this.date
      );
    }

    // Mise à jour des modes de paiements en fonction des acomptes
    this.les_mode_de_paiements = this.les_mode_de_paiements.map((mode: any) => {
      // On filtre les acomptes liés à ce mode de paiement et au vendeur sélectionné s'il y en a un
      mode.les_accomptes = this.les_accomptes.filter((acompte: any) => {
        const isSameMode = +acompte.id_mode_de_paiement === +mode.id_mode_de_paiement;
        const isSameVendeur = this.selected_vendeur_id
          ? acompte.id_utilisateur == this.selected_vendeur_id
          : true;
        return isSameMode && isSameVendeur;
      });

      // On calcule la somme théorique pour ce mode de paiement
      mode.somme_theorique = mode.les_accomptes.reduce(
        (total: number, acompte: any) => total + (+acompte.montant || 0),
        0
      );

      return mode;
    });

    this.calculerStatistiques();

    this.createChart(this.les_mode_de_paiements);

    this.mode_current = this.les_mode_de_paiements[0];
  }

  calculerStatistiques() {
    const data = this.les_mode_de_paiements;

    this.stats.total_encaissement = data.reduce((total: number, mode: any) => total + +mode.somme_theorique,0);

    this.stats.fond_de_caisse = this.current_pv?.fond_de_caisse || 0;

    this.stats.total_depense = this.les_depenses.reduce((total: number, depense: any) => total + (+depense.montant || 0),0);

    this.stats.total_en_caisse = (this.stats.total_encaissement + this.stats.fond_de_caisse)-this.stats.total_depense ;

  }

}
