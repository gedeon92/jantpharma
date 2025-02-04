import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-ajustement-stock',
  templateUrl: './add-ajustement-stock.component.html',
  styleUrls: ['./add-ajustement-stock.component.scss'],
})
export class AddAjustementStockComponent {
  @Output()
  cb_add_ajustement_stock = new EventEmitter();
  @Input()matiere_premiere:any;
  reactiveForm_add_ajustement_stock!: FormGroup;
  submitted: boolean = false;
  loading_add_ajustement_stock: boolean = false;
  form_details: any = {};
  loading_get_details_add_ajustement_stock_form = false;
  constructor(private formBuilder: FormBuilder, public api: ApiService,public activeModal: NgbActiveModal) {}

  ngOnInit(): void {
    this.get_details_add_ajustement_stock_form();
    this.init_form();
  }
  init_form() {
    this.reactiveForm_add_ajustement_stock = this.formBuilder.group({
      id_matiere_premiere: [this.matiere_premiere.id_matiere_premiere, Validators.required],
      quantite: ['',Validators.required],
      type: ['augmenter',Validators.required],
      date: [this.api.format_current_date().jma3, Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any {
    return this.reactiveForm_add_ajustement_stock.controls;
  }
  // validation du formulaire
  onSubmit_add_ajustement_stock() {
    this.submitted = true;
    console.log(this.reactiveForm_add_ajustement_stock.value);
    // stop here if form is invalid
    if (this.reactiveForm_add_ajustement_stock.invalid) {
      return;
    }
    var ajustement_stock = this.reactiveForm_add_ajustement_stock.value;
    this.add_ajustement_stock(ajustement_stock);
  }
  // vider le formulaire
  onReset_add_ajustement_stock() {
    this.submitted = false;
    this.reactiveForm_add_ajustement_stock.reset();
  }
  add_ajustement_stock(ajustement_stock: any) {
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
          this.onReset_add_ajustement_stock();
          // alert('Opération éffectuée avec succés');
          this.activeModal.close(reponse)
          this.api.Swal_success("Opération éffectuée avec succés");
          this.cb_add_ajustement_stock.emit({
            status: true,
            ajustement_stock: reponse.data,
          });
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

  get_details_add_ajustement_stock_form() {
    this.loading_get_details_add_ajustement_stock_form = true;
    this.api.taf_post(
      'ajustement_stock/get_form_details',
      {},
      (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data;
          console.log(
            'Opération effectuée avec succés sur la table ajustement_stock. Réponse= ',
            reponse
          );
        } else {
          console.log(
            "L'opération sur la table ajustement_stock a échoué. Réponse= ",
            reponse
          );
          alert("L'opération a echoué");
        }
        this.loading_get_details_add_ajustement_stock_form = false;
      },
      (error: any) => {
        this.loading_get_details_add_ajustement_stock_form = false;
      }
    );
  }
}
