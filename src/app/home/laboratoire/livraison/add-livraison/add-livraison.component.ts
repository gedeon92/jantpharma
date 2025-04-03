
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { NgSelectModule } from '@ng-select/ng-select';
import moment from 'moment';
@Component({
  selector: 'app-add-livraison',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule, NgSelectModule], // Dépendances importées
  templateUrl: './add-livraison.component.html',
  styleUrls: ['./add-livraison.component.scss']
})
export class AddLivraisonComponent {
  reactiveForm_add_livraison !: FormGroup;
  submitted: boolean = false
  loading_add_livraison: boolean = false
  form_details: any = {}
  loading_get_details_add_livraison_form = false
  @Input() selected_commande: any;
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_livraison_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_livraison = this.formBuilder.group({
      id_commande: [this.selected_commande.id_commande,Validators.required],
      date: [moment().format('YYYY-MM-DD'), Validators.required],
      les_details: this.formBuilder.array(
        this.selected_commande.les_details
          .filter((one: any) => (+one.quantite - +one.quantite_livree) > 0)
          .map((one: any) => this.createForm(one))
      ),
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_livraison.controls; }
  // validation du formulaire
  onSubmit_add_livraison() {
    this.submitted = true;
    console.log(this.reactiveForm_add_livraison.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_livraison.invalid) {
      return;
    }
    var livraison = this.reactiveForm_add_livraison.value
    console.log(this.selected_commande);
    this.add_livraison(livraison)
  }
  // vider le formulaire
  onReset_add_livraison() {
    this.submitted = false;
    this.reactiveForm_add_livraison.reset();
  }
  add_livraison(livraison: any) {
    this.loading_add_livraison = true;
    this.api.taf_post("livraison/add", livraison, (reponse: any) => {
      this.loading_add_livraison = false;
      if (reponse.status) {
        this.selected_commande.les_details = this.selected_commande.les_details.map((one: any) => {
          const livraisonDetail = livraison.les_details.find(
            (liv: any) => liv.id_detail_approvisionnement === one.id_detail_approvisionnement
          );
          return {
            ...one,
            quantite_livree: livraisonDetail ? (+one.quantite_livree || 0) + +livraisonDetail.quantite : +one.quantite_livree || 0,
          };
        });
        reponse.selected_commande=this.selected_commande;
        console.log("Opération effectuée avec succés sur la table livraison. Réponse= ", reponse);
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
        this.onReset_add_livraison()
      } else {
        console.log("L'opération sur la table livraison a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_livraison = false;
    })
  }

  get_details_add_livraison_form() {
    this.loading_get_details_add_livraison_form = true;
    this.api.taf_post("livraison/get_form_details", {id_entreprise:this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table livraison. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table livraison a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_add_livraison_form = false;
    }, (error: any) => {
      this.loading_get_details_add_livraison_form = false;
    })
  }


  createForm(one:any): FormGroup {
    let quantite=one?.quantite-(one?.quantite_livree||0);
    return this.formBuilder.group({
      id_detail_approvisionnement: [one?.id_detail_approvisionnement, Validators.required],
      quantite: [(one?.quantite-(one?.quantite_livree||0)), [Validators.required,Validators.max(quantite)]],
    });
  }

  onRemoveForm(index: number) {
    if (this.f.les_details.length > 1) {
      (this.f.les_details as FormArray).removeAt(index);
    } else {
      this.api.Swal_error('Il faut avoir au moins un produit pour effectuer une commande.')
    }
  }

  get_quantite(id:any){
    let qte=this.selected_commande.les_details.find((one:any)=>id==one.id_detail_approvisionnement);
    return qte.quantite-qte.quantite_livree;
  }
}
