import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-cloture',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputNumberModule],
  templateUrl: './cloture.component.html',
  styleUrls: ['./cloture.component.scss']
})
export class ClotureComponent implements OnInit {
  @Input() one_pv: any = {};
  @Input() les_accomptes: any = {};
  clotureForm!: FormGroup;
  loading_add_caisse_details_caisse_pv_caisse_2 :boolean=false
  les_acomptes: any[] = [];
  loading: boolean = false;
  selectedIndex: any
  submitted: boolean = false
  constructor(
    private formBuilder: FormBuilder,
    public api: ApiService,
    public activeModal: NgbActiveModal
  ) { }

  ngOnInit(): void {
    console.log("les_accomptes",this.les_accomptes)
    this.update_consommation_form()
    // this.get_details_add_caisse_pv_caisse_2_form();
  }

  onReset_add_clotureForm() {
    this.submitted = false;
    this.clotureForm.reset();
  }
  init_form() {
    this.clotureForm = this.formBuilder.group({
      acomptes: this.formBuilder.array([]),
    });
  }
  build_champs_mode(un: any) {
    return this.formBuilder.group({
      id_mode_de_paiement: un.id_mode_de_paiement,
      id_caisse_pv_caisse_2: this.one_pv.id_caisse_pv_caisse_2,
      libelle: un.libelle,
      somme_theorique: un.somme_theorique,
      somme_reelle: ["", Validators.required],
    });
  }
  update_consommation_form() {
    this.init_form()
    this.les_accomptes?.forEach((un_vaccin: any) => {
      (this.f.acomptes as FormArray).push(this.build_champs_mode(un_vaccin))
    })
    console.log("value",this.f.value)
    this.clotureForm.updateValueAndValidity()
  }
  get f(): any { return this.clotureForm.controls; }

  get_details_add_caisse_pv_caisse_2_form() {
    const params = {
      id_entreprise: this.one_pv.id_entreprise,
      id_utilisateur: this.one_pv.id_utilisateur,
      jour: this.one_pv.jour,
    };
    this.loading = true;
    this.api.taf_post(
      'caisse_pv_caisse_2/get_form_details_2',
      params,
      (response: any) => {
        if (response.status) {
          console.log("response",response)
          this.les_acomptes = response.data.les_acomptes?.reduce((res: any[], current: any) => {
            const existing = res.find((one: any) => one.id_mode_de_paiement === current.id_mode_de_paiement);
            if (existing) {
              existing.les_accomptes.push(current);
            } else {
              res.push({
                id_mode_de_paiement: current.id_mode_de_paiement,
                libelle: current.libelle,
                les_accomptes: [current],
              });
            }
            return res;
          }, []).map((one: any) => {
            one.somme_theorique = one.les_accomptes.reduce((prev: number, curr: any) => prev + +curr.montant, 0);
            return one;
          });
          console.log("les_acomptes",this.les_acomptes)
          this.update_consommation_form()
        }
        this.loading = false;
      },
      (error: any) => console.error(error)
    );
  }

  toggleDetails(index: number) {
    this.selectedIndex = this.selectedIndex === index ? null : index;
  }

  validerCloture() {
    this.submitted = true
    if (this.clotureForm.invalid) {
      return
    }
    const formValues = this.clotureForm.value;
    console.log("formValues",formValues)
    this.add_caisse_details_caisse_pv_caisse_2(formValues)
  }

  get acomptes() {
    return this.clotureForm.get('acomptes') as FormArray;
  }
  add_caisse_details_caisse_pv_caisse_2(caisse_details_caisse_pv_caisse_2: any) {
    this.loading_add_caisse_details_caisse_pv_caisse_2 = true;
    this.api.taf_post("caisse_details_caisse_pv_caisse_2/add", caisse_details_caisse_pv_caisse_2, (reponse: any) => {
      this.loading_add_caisse_details_caisse_pv_caisse_2 = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_details_caisse_pv_caisse_2. Réponse= ", reponse);
        this.onReset_add_clotureForm()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({
          status: true,
        })
      } else {
        console.log("L'opération sur la table caisse_details_caisse_pv_caisse_2 a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_caisse_details_caisse_pv_caisse_2 = false;
    })
  }
}
