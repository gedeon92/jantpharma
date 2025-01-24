import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { AddDetailControleComponent } from '../add-detail-controle/add-detail-controle.component';
import { EditDetailControleComponent } from '../edit-detail-controle/edit-detail-controle.component';

@Component({
  selector: 'app-detail-controle',
  templateUrl: './detail-controle.component.html',
  styleUrl: './detail-controle.component.scss'
})
export class DetailControleComponent implements OnInit {
  // @Input()
  // one_facturation_controle: any
  loading_get_facturation_detail_controle = false
  details: any = {
    les_articles: [],
    controle: {}
  }
  // list: any[] = []
  // filter: any = {
  //   text: "",
  // }
  // p: number = 1;
  id_controle = 0
  stats: any = {
    chiffre_affaire: 0,
    nombre_produit: 0,
    nombre_vente: 0,
    dette_client: 0,
    chiffre_affaire_encaisse: 0,
    benefice: 0
  }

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
  loading_get_facturation_controle = false;
  switch_choice = '';
  controle: any;

  // les_entrepots: any[]=[];
  filter: any = {
    text: '',
    id_entrepot: '',
    les_entrepots: [],
    id_type_matiere_premiere: '',
    les_type_matiere_premieres: [],
  };

  loading_add_facturation_detail_controle = false;
  p: number = 1;

  constructor(public api: ApiService, public modalService: NgbModal, public a_route: ActivatedRoute) { }
  ngOnInit(): void {
    // this.get_matiere_premiere();
    this.a_route.params.subscribe((params: any) => {
      if (params["id_controle"]) {
        this.id_controle = params["id_controle"]
        // this.get_controle(this.id_controle)
        // this.get_facturation_detail_controle()
        this.get_matiere_premiere();
      }
    })
  }


  get_matiere_premiere() {
    this.loading_get_matiere_premiere = true;
    this.api.taf_post(
      'facturation_detail_controle/get_stock_inventaire',
      { id_entreprise: this.api.current_entreprise.id_entreprise,id_controle:this.id_controle },
      (reponse: any) => {
        if (reponse.status) {
          // this.les_matiere_premieres = reponse.data
          //   .reduce((res: any[], actu: any) => {
          //     // verifier si
          //     actu.quantite_restante = +actu.total_achat - +actu.total_vente + (+actu.total_ajustement) + (+actu.total_entree) - (+actu.total_sortie) + (+actu.total_trans_entree) - (+actu.total_trans_sortie) +(+actu.quantite_inventaire||0);
          //     // actu.quantite_reelle = (actu.quantite_reelle || actu.quantite_restante);
          //     actu.is_input = false;
          //     const newEntry = Object.assign({}, actu);
          //     let actu_existe_index = res.findIndex((one: any) => one.id_matiere_premiere == actu.id_matiere_premiere); // -1 s'il n'existe pas
          //     if (actu_existe_index !== -1) {
          //       res[actu_existe_index].les_details.push(newEntry);
          //     } else {
          //       newEntry.les_details = [actu];
          //       res.push(newEntry);
          //     }
          //     return res;
          //   }, [])
          //   .map((one: any) => {
          //     one.les_details = one.les_details.reduce((res: any[], actu: any) => {
          //       // verifier si
          //       // const newEntry = Object.assign({}, actu);
          //       let actu_existe_index = res.findIndex((one: any) => one.id_entrepot == actu.id_entrepot); // -1 s'il n'existe pas
          //       if (actu_existe_index !== -1) {
          //         res[actu_existe_index].quantite_restante += actu.quantite_restante;
          //         // actu.quantite_reelle = (actu.quantite_reelle || actu.quantite_restante);
          //       } else {
          //         res.push(actu);
          //       }
          //       return res;
          //     }, []);
          //     return one;
          //   }).map((one: any) => {
          //     one.les_details.map((one: any) => {
          //       one.quantite_reelle = (one.quantite_reelle || one.quantite_restante);
          //       // one.ecart = one.quantite_reelle - one.quantite_restante ;
          //       one.ecart = (one.quantite_restante > 0 ? one.quantite_reelle - one.quantite_restante :( one.quantite_reelle<0&&one.quantite_restante<0?  one.quantite_reelle - one.quantite_restante:  one.quantite_reelle + one.quantite_restante));
          //       if (!one.quantite_restante || one.quantite_restante < (one.seuil_de_stock || 1)) {
          //         one.stock_couleur = 'text-danger';
          //       } else if (one.quantite_restante < (one.seuil_de_stock || 1) * 2) {
          //         one.stock_couleur = 'text-warning';
          //       } else if (one.quantite_restante > (one.seuil_de_stock || 1) * 2) {
          //         one.stock_couleur = 'text-success';
          //       }
          //       return one;
          //     });
          //     return one;
          //   });

          // this.filter.les_type_matiere_premieres = reponse.data.reduce(
          //   (res: any[], actu: any) => {
          //     let type_matiere_premiere_existe_index = res.findIndex(
          //       (one: any) =>
          //         one.id_type_matiere_premiere == actu.id_type_matiere_premiere
          //     );
          //     if (type_matiere_premiere_existe_index == -1) {
          //       res.push({
          //         id_type_matiere_premiere: actu.id_type_matiere_premiere,
          //         libelle_type_matiere_premiere:
          //           actu.libelle_type_matiere_premiere,
          //       });
          //     } else {
          //     }
          //     return res;
          //   },
          //   []
          // );

          // this.filter.les_entrepots = reponse.data.reduce(
          //   (res: any[], actu: any) => {
          //     let entrepot_existe_index = res.findIndex(
          //       (one: any) => one.id_entrepot == actu.id_entrepot
          //     );
          //     if (entrepot_existe_index == -1) {
          //       res.push({
          //         id_entrepot: actu.id_entrepot,
          //         nom: actu.nom,
          //       });
          //     } else {
          //     }
          //     return res;
          //   },
          //   []
          // );
          console.log('filter = ', this.filter);
          console.log('reponse = ', reponse);
          // this.get_les_entrepot(this.les_matiere_premieres)
          this.filter_change();
          console.log('Opération effectuée avec succés sur la table matiere_premiere. Réponse= ', reponse);
          console.log('hindou= ', this.les_matiere_premieres);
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

  filter_change() {
    console.log('filter= ', this.filter);
    this.list = this.les_matiere_premieres
      .filter((one_matiere_premiere: any) => {
        let text = this.filter.text == '' || JSON.stringify(one_matiere_premiere).toLowerCase().includes(this.filter.text.toLowerCase()); // text
        let type_matiere_premiere = this.filter.id_type_matiere_premiere == '' || one_matiere_premiere.id_type_matiere_premiere == this.filter.id_type_matiere_premiere;
        let id_entrepot = this.filter.id_entrepot == '' || one_matiere_premiere.id_entrepot == this.filter.id_entrepot;
        return text && type_matiere_premiere && id_entrepot;
      })
    // .reduce((res: any[], actu: any) => {
    //   let copy = Object.assign({}, actu);
    //   let mp_exist_index = res.findIndex(
    //     (one: any) => one.id_matiere_premiere == actu.id_matiere_premiere
    //   );
    //   if (mp_exist_index == -1) {
    //     // n'existe pas
    //     copy.les_details = [copy];
    //     res.push(copy);
    //   } else {
    //     res[mp_exist_index].les_details.push(copy);
    //   }
    //   return res;
    // }, []);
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



  show_input_label(one_matiere_premiere: any, type: any) {
    if (type == 'show') {
      // alert('hello')
      one_matiere_premiere.is_input = true;
    } else if (type == 'validate') {
      // alert('validé');
      // one_matiere_premiere.is_input = false;
      // return;
      if (one_matiere_premiere.quantite_reelle && one_matiere_premiere.quantite_reelle>=0) {
        let facturation_controle: any = {};
        facturation_controle.quantite_reelle = one_matiere_premiere.quantite_reelle;
        facturation_controle.id_controle = this.id_controle;
        facturation_controle.id_matiere_premiere = one_matiere_premiere.id_matiere_premiere;
        facturation_controle.id_entrepot = one_matiere_premiere.id_entrepot;
        this.add_facturation_detail_controle(facturation_controle);
        one_matiere_premiere.is_input = false;
      } else {
        this.api.Swal_error('Veuillez remplir le champs');
      }
    }
  }

  add_facturation_detail_controle(facturation_controle: any) {
    this.loading_add_facturation_detail_controle = true;
    this.api.taf_post("facturation_detail_controle/add", facturation_controle, (reponse: any) => {
      this.loading_add_facturation_detail_controle = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table facturation_detail_controle. Réponse= ", reponse);
        // this.onReset_add_facturation_detail_controle()
        this.api.Swal_success('Opération éffectuée avec succés');
        this.get_matiere_premiere();
        // this.api.Swal_success('Opération éffectuée avec succés');
      } else {
        console.log("L'opération sur la table facturation_detail_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_facturation_detail_controle = false;
    })
  }

  get_facturation_detail_controle() {
    this.loading_get_facturation_detail_controle = true;
    this.api.taf_post("facturation_controle/get_inventaire", { id_controle: this.id_controle }, (reponse: any) => {
      if (reponse.status) {
        reponse.data.les_articles = this.api.transformer_article(reponse.data.les_articles)
        this.details = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table facturation_detail_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_detail_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_facturation_detail_controle = false;
    }, (error: any) => {
      this.loading_get_facturation_detail_controle = false;
    })
  }

  // cloturer inventaire
  async cloturer() {
    if (await this.api.Swal_confirm("Êtes-vous sûr","Cette action est irréversible et impactera le stock")) {
      let articles: any = [];
      this.les_matiere_premieres.map((one: any) => {
        one.les_details.map((one: any) => {
          if (!one.deja_inventaire) {
            let fit_actu: any = {};
            fit_actu.id_controle = this.id_controle;
            fit_actu.id_entrepot = one.id_entrepot;
            fit_actu.id_matiere_premiere = one.id_matiere_premiere;
            fit_actu.quantite_reelle = one.quantite_restante;
            articles.push(fit_actu)
          }
        }, []);
      });
      this.loading_add_facturation_detail_controle = true;
      this.api.taf_post("facturation_detail_controle/cloture_inventaire", { les_details: articles, id_controle: this.id_controle }, (reponse: any) => {
        if (reponse.status) {
          this.get_matiere_premiere();
          this.get_controle(this.id_controle)
          this.api.Swal_success("Opération éffectuée avec succés");
          console.log("Opération effectuée avec succés sur la table facturation_detail_controle. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table facturation_detail_controle a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué");
        }
        this.loading_add_facturation_detail_controle = false;
      }, (error: any) => {
        this.loading_add_facturation_detail_controle = false;
      })
    }
  }

  get_controle(id_controle: any) {
    this.loading_get_facturation_controle = true
    this.api.taf_post("facturation_controle/get", { id_controle: this.id_controle }, (reponse: any) => {
      if (reponse.status) {
        this.controle = reponse.data[0];
        if (this.controle.etat) {
          this.api.Swal_info('Cet inventaire a été clôturé, et ne peut être modifié');
        }
        console.log("Opération effectuée avec succés sur la table facturation_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_facturation_controle = false;
    }, (error: any) => {
      this.loading_get_facturation_controle = false;
    })
  }
}
