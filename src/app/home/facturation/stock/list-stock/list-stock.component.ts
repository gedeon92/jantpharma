import { map } from 'rxjs';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { AddMatierePremiereComponent } from '../../matiere-premiere/add-matiere-premiere/add-matiere-premiere.component';
import { EditMatierePremiereComponent } from '../../matiere-premiere/edit-matiere-premiere/edit-matiere-premiere.component';
import { AddPrixComponent } from '../../prix/add-prix/add-prix.component';
import { AddAjustementStockComponent } from '../../ajustement-stock/add-ajustement-stock/add-ajustement-stock.component';
import { AddEntreeSortieComponent } from '../../ajustement-stock/add-entree-sortie/add-entree-sortie.component';
import { AddTransfertComponent } from '../../transfert/add-transfert/add-transfert.component';
import moment from 'moment';

@Component({
  selector: 'app-list-stock',
  templateUrl: './list-stock.component.html',
  styleUrl: './list-stock.component.scss',
})
export class ListStockComponent {
  @ViewChild('closseAddMatierePremiereModal')
  closseAddMatierePremiereModal!: ElementRef;
  @ViewChild('closseUpdateMatierePremiereModal')
  closseUpdateMatierePremiereModal!: ElementRef;

  loading_get_matiere_premiere = false;
  les_matiere_premieres: any[] = [];
  list: any[] = [];
  selected_matiere_premiere: any = undefined;
  matiere_premiere_to_edit: any = undefined;
  loading_delete_matiere_premiere = false;
  loading_add_ajustement_stock = false;
  switch_choice = '';

  // les_entrepots: any[]=[];
  filter: any = {
    text: '',
    date_debut: moment().subtract(15, "d").format("YYYY-MM-DD"),
    date_fin: moment().format("YYYY-MM-DD"),
    id_entrepot: '',
    les_entrepots: [],
    id_type_matiere_premiere: '',
    les_type_matiere_premieres: [],
    id_filtre: "",
    les_filtres: [
      { id_filtre: 1, libelle: "Expiré" },
      { id_filtre: 2, libelle: "En Rupture" },
      { id_filtre: 3, libelle: "En Rupture dans 10 jours" },
      { id_filtre: 4, libelle: "En Rupture dans 1 mois" },
    ],
    id_ordre: 1,
    les_ordres: [
      { id_filtre: 1, libelle: "Plus forte rotation" },
      { id_filtre: 2, libelle: "Plus faible rotation" },
      { id_filtre: 3, libelle: "Expiration proche" },
      { id_filtre: 3, libelle: "Dormant" },
      { id_filtre: 4, libelle: "Plus cher" },
      { id_filtre: 5, libelle: "Moins cher" },
    ]
  };

  p: number = 1;

  filter_change(type?: string) {
    console.log('filter= ', this.filter);
    if (type == "date") {
      this.get_matiere_premiere()
    } else {
      this.list = this.les_matiere_premieres.filter((one_matiere_premiere: any) => {
        let text = this.filter.text == '' || JSON.stringify(one_matiere_premiere).toLowerCase().includes(this.filter.text.toLowerCase()); // text
        let order: any = true;
        switch (this.filter.id_filtre) {
          case 1:// Expirés
            order = moment().isAfter(one_matiere_premiere.date_peremption);
            break;
          case 2:// Rupture
            order = one_matiere_premiere.restant <= 0;
            break;
          case 3:// Rupture dans 10 jours
            order = one_matiere_premiere.jour_restant <= 10;
            break;
          case 4:// Rupture dans 1 mois
            order = one_matiere_premiere.jour_restant <= 30;
            break;
          default:
            order = true
            break;
        }
        return text && order
      })
        .sort((a: any, b: any) => {
          switch (this.filter.id_ordre) {
            case 1: // Plus forte rotation
              return b.frequence_vente - a.frequence_vente;
            case 2: // Plus faible rotation
              return a.frequence_vente - b.frequence_vente;
            case 3: // Expiration proche
              return moment(a.date_peremption).diff(b.date_peremption);
            case 4: // Rupture dans 1 mois
              return a.jour_restant - b.jour_restant;
            default:
              return 0;
          }
        });
      console.log("filter = ", this.filter)

    }
  }
  constructor(public api: ApiService, private modalService: NgbModal) { }

  ngOnInit(): void {
    this.filter.id_entreprise = this.api.current_entreprise.id_entreprise
    this.get_matiere_premiere();
  }

  get_matiere_premiere() {
    this.loading_get_matiere_premiere = true;
    this.api.taf_post(
      'facturation_matiere_premiere/get_stock_2', this.filter, (reponse: any) => {
        if (reponse.status) {
          this.les_matiere_premieres = reponse.data
            .reduce((res: any[], one: any) => {
              let actu = Object.assign({}, one);
              actu.quantite_restante = actu.total_achat - actu.total_vente
              let actu_existe_index = res.findIndex((one: any) => one.id_matiere_premiere == actu.id_matiere_premiere); // -1 s'il n'existe pas
              if (actu_existe_index !== -1) {
                res[actu_existe_index].cumul_vente += +actu.total_vente
                res[actu_existe_index].cumul_achat += +actu.total_achat
                res[actu_existe_index].les_details.push(actu);
              } else {
                actu.cumul_vente = +actu.total_vente
                actu.cumul_achat = +actu.total_achat
                actu.les_details = [actu];
                res.push(actu);
              }
              return res;
            }, [])
            .map((one: any) => {
              one.les_details.map((one: any) => {
                let duree = moment(this.filter.date_fin).diff(this.filter.date_debut, "d")
                one.restant = +one.cumul_achat - +one.cumul_vente
                one.frequence_vente = one.cumul_vente / duree
                one.jour_restant = one.frequence_vente ? ((+one.cumul_achat - +one.cumul_vente) / one.frequence_vente) : false
                one.jour_restant_peremption = moment(one.date_peremption).diff(moment(), "d")
                one.restant_text = one.jour_restant ? moment().add(one.jour_restant, "d").fromNow() : ""
                one.peremption_text = one.date_peremption ? moment(one.date_peremption).fromNow() : ""
                if (!one.quantite_restante || one.quantite_restante < (one.seuil_de_stock || 1)) {
                  one.stock_couleur = 'text-danger';
                } else if (one.quantite_restante < (one.seuil_de_stock || 1) * 2) {
                  one.stock_couleur = 'text-warning';
                } else if (one.quantite_restante > (one.seuil_de_stock || 1) * 2) {
                  one.stock_couleur = 'text-success';
                }
                return one;
              });
              return one;
            });
          console.log("les_matiere_premieres = ", this.les_matiere_premieres);
          this.filter.les_type_matiere_premieres = reponse.data.reduce(
            (res: any[], actu: any) => {
              let type_matiere_premiere_existe_index = res.findIndex(
                (one: any) =>
                  one.id_type_matiere_premiere == actu.id_type_matiere_premiere
              );
              if (type_matiere_premiere_existe_index == -1) {
                res.push({
                  id_type_matiere_premiere: actu.id_type_matiere_premiere,
                  libelle_type_matiere_premiere:
                    actu.libelle_type_matiere_premiere,
                });
              } else {
              }
              return res;
            },
            []
          );
          this.filter.les_entrepots = reponse.data.reduce(
            (res: any[], actu: any) => {
              let entrepot_existe_index = res.findIndex(
                (one: any) => one.id_entrepot == actu.id_entrepot
              );
              if (entrepot_existe_index == -1) {
                res.push({
                  id_entrepot: actu.id_entrepot,
                  nom: actu.nom,
                });
              } else {
              }
              return res;
            },
            []
          );
          console.log('filter = ', this.filter);
          // this.get_les_entrepot(this.les_matiere_premieres)
          this.filter_change();
          console.log(
            'Opération effectuée avec succés sur la table matiere_premiere. Réponse= ',
            reponse
          );
        } else {
          console.log(
            "L'opération sur la table matiere_premiere a échoué. Réponse= ",
            reponse
          );
          alert("L'opération a echoué");
        }
        this.loading_get_matiere_premiere = false;
      },
      (error: any) => {
        this.loading_get_matiere_premiere = false;
      }
    );
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_matiere_premieres.unshift(event.matiere_premiere);
      this.get_matiere_premiere();
      this.closseAddMatierePremiereModal.nativeElement.click();
    } else {
    }
  }

  after_edit(params: any) {
    // this.les_matiere_premieres[this.les_matiere_premieres.indexOf(this.matiere_premiere_to_edit)] = params.new_data;
    this.get_matiere_premiere();
    this.closseUpdateMatierePremiereModal.nativeElement.click();
  }

  voir_plus(one_matiere_premiere: any) {
    this.selected_matiere_premiere = one_matiere_premiere;
  }

  on_click_edit(one_matiere_premiere: any) {
    this.matiere_premiere_to_edit = one_matiere_premiere;
  }

  on_close_modal_edit() {
    this.matiere_premiere_to_edit = undefined;
  }

  get_les_entrepot(les_matiere_premieres: any[]) {
    this.filter.les_entrepots = les_matiere_premieres.reduce(
      (res: any[], actu: any) => {
        let actu_exist = res.find(
          (one: any) => one.id_entrepot == actu.id_entrepot
        );
        if (actu_exist) {
          // si actu existe deja dans res
          // rien
        } else {
          res.push(actu);
        }
        return res;
      },
      []
    );
  }
  openModal_add_article() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: 'xl', //'sm' | 'lg' | 'xl' | string
    };
    const modalRef = this.modalService.open(AddMatierePremiereComponent, {
      ...options,
      backdrop: 'static',
    });
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere();
      } else {
      }
    });
  }
  openModal_edit_article(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: 'xl', //'sm' | 'lg' | 'xl' | string
    };
    const modalRef = this.modalService.open(EditMatierePremiereComponent, {
      ...options,
      backdrop: 'static',
    });
    modalRef.componentInstance.matiere_premiere_to_edit = data;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere();
      } else {
      }
    });
  }
  openModal_edit_prix(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: 'xl', //'sm' | 'lg' | 'xl' | string
    };
    const modalRef = this.modalService.open(AddPrixComponent, {
      ...options,
      backdrop: 'static',
    });
    modalRef.componentInstance.matiere_premiere = data;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere();
      } else {
      }
    });
  }
  // ajustement stock
  openModal_ajustement_stock(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: 'xl', //'sm' | 'lg' | 'xl' | string
    };
    const modalRef = this.modalService.open(AddAjustementStockComponent, {
      ...options,
      backdrop: 'static',
    });
    modalRef.componentInstance.matiere_premiere = data;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere();
      } else {
      }
    });
  }
  // entree sortie stock
  openModal_entree_sortie(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: 'xl', //'sm' | 'lg' | 'xl' | string
    };
    const modalRef = this.modalService.open(AddEntreeSortieComponent, {
      ...options,
      backdrop: 'static',
    });
    modalRef.componentInstance.type = data;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere();
      } else {
      }
    });
  }

  show_input_label(one: any, one_matiere_premiere: any, type: any) {
    if (type == 'show') {
      one_matiere_premiere.is_input = true;
    } else if (type == 'cancel') {
      one_matiere_premiere.is_input = false;
      one_matiere_premiere.ajustement_stock = undefined;
    } else if (type == 'validate') {
      if (one_matiere_premiere.ajustement_stock) {
        // this.api.Swal_success('validate '+one_matiere_premiere.ajustement_stock);
        let ajustement_stock: any = {};
        ajustement_stock.id_matiere_premiere =
          one_matiere_premiere.id_matiere_premiere;
        ajustement_stock.id_entrepot = one_matiere_premiere.id_entrepot;
        ajustement_stock.quantite =
          one_matiere_premiere.ajustement_stock -
          one_matiere_premiere.quantite_restante;
        ajustement_stock.date = this.api.format_current_date().jma3;
        ajustement_stock.id_entreprise =
          this.api.current_entreprise.id_entreprise;
        this.add_ajustement_stock(ajustement_stock);
        one_matiere_premiere.ajustement_stock = undefined;
        one_matiere_premiere.is_input = false;
        console.warn('data', ajustement_stock);
      } else {
        this.api.Swal_info('Veuillez remplir le champs');
      }
    }
  }

  add_ajustement_stock(ajustement_stock: any) {
    // console.warn(ajustement_stock);
    // return;
    this.loading_add_ajustement_stock = true;
    this.api.taf_post(
      'ajustement_stock/add',
      ajustement_stock,
      (reponse: any) => {
        this.loading_add_ajustement_stock = false;
        if (reponse.status) {
          console.log(
            'Opération effectuée avec succés sur la table ajustement_stock. Réponse= ',
            reponse
          );
          // alert('Opération éffectuée avec succés');
          this.api.Swal_success('Opération éffectuée avec succés');
          this.get_matiere_premiere();
        } else {
          console.log(
            "L'opération sur la table ajustement_stock a échoué. Réponse= ",
            reponse
          );
          // alert("L'opération a echoué");
          this.api.Swal_error("L'opération a echoué");
        }
      },
      (error: any) => {
        this.loading_add_ajustement_stock = false;
      }
    );
  }
  // add facturation
  openModal_add_facturation_transfert() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: 'lg', //'sm' | 'lg' | 'xl' | string
    };
    const modalRef = this.modalService.open(AddTransfertComponent, {
      ...options,
      backdrop: 'static',
    });
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_facturation_transfert()
        this.get_matiere_premiere();
      } else {
      }
    });
  }

  get_total_stock(one_matiere_premiere: any) {
    return one_matiere_premiere.reduce((prev = 0, actu: any) => {
      return prev + +actu.quantite_restante;
    }, 0);
  }

  // choice change
  switch_choice_change() { }
}
