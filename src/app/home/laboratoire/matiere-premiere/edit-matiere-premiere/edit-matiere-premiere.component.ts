
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-matiere-premiere',
  templateUrl: './edit-matiere-premiere.component.html',
  styleUrls: ['./edit-matiere-premiere.component.scss']
})
export class EditMatierePremiereComponent {
  reactiveForm_edit_matiere_premiere !: FormGroup;
  submitted: boolean = false
  loading_edit_matiere_premiere: boolean = false
  @Input()
  matiere_premiere_to_edit: any = {}
  form_details: any = {}
  loading_get_details_add_matiere_premiere_form = false
  information_facultatives = false
  stats: any = {
    montant_total: 0,
    devise: {
      titre: "FCFA",
      symbole: "f"
    }
  }
  scannedCode = "";
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    console.log("matiere_premiere_to_edit = ", this.matiere_premiere_to_edit)
    this.get_details_add_matiere_premiere_form()
    this.update_form(this.matiere_premiere_to_edit)
  }
  // mise à jour du formulaire
  update_form(matiere_premiere_to_edit: any) {
    this.reactiveForm_edit_matiere_premiere = this.formBuilder.group({
      id_type_matiere_premiere: [matiere_premiere_to_edit.id_type_matiere_premiere || ""],
      id_entrepot: [matiere_premiere_to_edit.id_entrepot || ""],
      libelle: [matiere_premiere_to_edit.libelle, Validators.required],
      unite_de_mesure: [matiere_premiere_to_edit.unite_de_mesure || "Unité"],
      prix_defaut: [matiere_premiere_to_edit.prix_defaut, Validators.required],
      prix_achat: [matiere_premiere_to_edit.prix_achat, Validators.required],
      code_cip: [matiere_premiere_to_edit.code_cip],
      code_bar: [matiere_premiere_to_edit.code_bar],
      marque: [matiere_premiere_to_edit.marque],
    });
    this.reactiveForm_edit_matiere_premiere.valueChanges.subscribe((data: any) => {
      // mettre = jour la devise
      if (data.id_devise == '1') {
        this.stats.devise = {
          titre: "FCFA",
          symbole: "f"
        }
      } else {
        this.stats.devise = this.form_details.les_facturation_devises.find((one: any) => one.id_devise == data.id_devise)
      }
    })
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_matiere_premiere.controls; }
  // validation du formulaire
  onSubmit_edit_matiere_premiere() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_matiere_premiere.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_matiere_premiere.invalid) {
      return;
    }
    var matiere_premiere = this.reactiveForm_edit_matiere_premiere.value
    this.edit_matiere_premiere({
      condition: { id_matiere_premiere: this.matiere_premiere_to_edit.id_matiere_premiere },
      data: matiere_premiere
    })
  }
  // vider le formulaire
  onReset_edit_matiere_premiere() {
    this.submitted = false;
    this.reactiveForm_edit_matiere_premiere.reset();
  }
  edit_matiere_premiere(matiere_premiere: any) {
    this.loading_edit_matiere_premiere = true;
    this.api.taf_post("facturation_matiere_premiere/edit", matiere_premiere, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table matiere_premiere. Réponse= ", reponse);
        this.onReset_edit_matiere_premiere()
        this.api.Swal_success("Opération effectuée avec succés");
      } else {
        console.log("L'opération sur la table matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_edit_matiere_premiere = false;
    }, (error: any) => {
      this.loading_edit_matiere_premiere = false;
    })
  }
  get_details_add_matiere_premiere_form() {
    this.loading_get_details_add_matiere_premiere_form = true;
    this.api.taf_post("facturation_matiere_premiere/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data

        if (this.f.id_devise?.value == '1') {
          this.stats.devise = {
            titre: "FCFA",
            symbole: "f"
          }
        } else {
          this.stats.devise = this.form_details.les_facturation_devises.find((one: any) => one.id_devise == this.f.id_devise.value)
        }
        console.log("Opération effectuée avec succés sur la table matiere_premiere. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_matiere_premiere_form = false;
    }, (error: any) => {
      this.loading_get_details_add_matiere_premiere_form = false;
    })
  }
  memes_information_change(event: any) {
    if (event.target.checked) {
      this.reactiveForm_edit_matiere_premiere.patchValue({
        produit_fini_commercial: {
          id_type_matiere_premiere: this.f.id_type_matiere_premiere.value,
          libelle: this.f.libelle.value,
          seuil_de_stock: this.f.seuil_de_stock.value,
          unite_de_mesure: this.f.unite_de_mesure.value,
          code_cip: this.f.code_cip.value,
          id_entrepot: this.f.id_entrepot.value,
          marque: this.f.marque.value,
          reference: this.f.reference.value,
          prix_defaut: this.f.prix_defaut.value,
        }
      })
    }
  }


  // code bar

  @HostListener('document:keypress', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const char = event.key;
    if (char === 'Enter') {
      console.log('Code scanné complet :', this.scannedCode);
      this.onBarcodeScanned(this.scannedCode);
      this.scannedCode = '';
    } else {
      // Ajoutez chaque caractère au code en cours de construction
      this.scannedCode += char;
    }
  }

  onBarcodeScanned(code: string) {
    console.log('Code reçu :', code);
    this.reactiveForm_edit_matiere_premiere.patchValue({
      code_bar: code
    });
  }
}
