import { AngularSignaturePadModule, NgSignaturePadOptions } from '@almothafar/angular-signature-pad';
import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../service/api/api.service';

@Component({
  selector: 'app-sign-text',
  standalone: true,
  imports: [AngularSignaturePadModule],
  templateUrl: './sign-text.component.html',
  styleUrl: './sign-text.component.scss'
})
export class SignTextComponent {
  @ViewChild('signature', { static: true }) signaturePad: any;
  reactiveForm_edit_employe !: FormGroup;
  loading_add_caisse_signature: boolean = false
  loading_edit_employe: boolean = false
  data: any;
  base64: any;
  employe_to_edit: any = {}
  signature_a : any 
  signature: any;
  image: any;
  id_employe: any;
  constructor(private formBuilder: FormBuilder, public api: ApiService, private router: Router) { }
  
  public signaturePadOptions: NgSignaturePadOptions = {
    'minWidth': 2,
    'canvasWidth': 900,
    'canvasHeight': 550,
    penColor: 'rgb(56,128,255)'
  }
 
  ngOnInit(): void {
    this.id_employe = this.api.token.token_decoded.taf_data.id_employe;
    this.update_form(this.employe_to_edit)
  }
  clear() {
    this.signaturePad.clear();
  }
  save() {
    const signatureDataURL = this.signaturePad.toDataURL();
    this.image = signatureDataURL.replace(/^data:image\/(png|jpg);base64,/, '');;
    this.reactiveForm_edit_employe.controls['signature'].setValue(this.image);
    // Vous pouvez maintenant utiliser this.signatureDataURL pour sauvegarder l'image
    //console.log('Données de l\'image de la signature:', this.image);
  }
  
  // mise à jour du formulaire
  update_form(employe_to_edit: any) {
    this.reactiveForm_edit_employe = this.formBuilder.group({
      signature: [employe_to_edit.signature],
    });
  }

  // validation du formulaire
  onSubmit_edit_employe() {
    this.save()
    //console.log(this.reactiveForm_edit_employe.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_employe.invalid) {
      return;
    }
    var employe = this.reactiveForm_edit_employe.value
    employe.id_utilisateur_entreprise = this.api.current_entreprise.id_utilisateur_entreprise
    this.add_caisse_signature(employe)
  }
  add_caisse_signature(caisse_signature: any) {
    this.loading_add_caisse_signature = true;
    this.api.taf_post("caisse_signature/add", caisse_signature, (reponse: any) => {
      this.loading_add_caisse_signature = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_signature. Réponse= ", reponse);
        this.clear()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table caisse_signature a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_caisse_signature = false;
    })
  }

  edit_employe(employe: any) {
    this.loading_edit_employe = true;
    this.api.taf_post("employe/edit", employe, (reponse: any) => {
      if (reponse.status) {
        // alert("Opération effectuée avec succés sur la table employe")
        this.api.Swal_success('Signature ajouté avec succés');
        this.router.navigate(["/home/pv-caisse"])
      } else {
        //console.log("L'opération sur la table employe a échoué. Réponse= ", reponse);
        this.api.Swal_error("Erreur d'ajout de la signature");
      }
      this.loading_edit_employe = false;
    }, (error: any) => {
      this.loading_edit_employe = false;
    })
  }
}
