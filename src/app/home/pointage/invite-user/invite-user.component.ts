import { Component, OnInit,  } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-invite-user',
  templateUrl: './invite-user.component.html',
  styleUrl: './invite-user.component.scss'
})
export class InviteUserComponent implements OnInit{

  // Attributs
  reactiveForm_invite_user: any;
  submitted = false;
  loading_invite_user = false;
  form_details:any;

  constructor(public api: ApiService, private formBuilder: FormBuilder,public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.init_form();
    this.get_form_details();
  }
  // invitations d'un user
  init_form() {
    this.reactiveForm_invite_user = this.formBuilder.group({
      // les_details: [this.createForm()]
      email: ["", Validators.required],
      id_entreprise: [this.api.current_entreprise.id_entreprise, Validators.required],
      id_privilege: ["", Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_invite_user?.controls; }

  // Fonction pour créer un nouveau formulaire d
  createForm(): FormGroup {
    return this.formBuilder.group({
      email: ["", Validators.required],
      id_entreprise: ["", Validators.required],
    });
  }


  // Ajouter un nouveau formulaire
  onAddForm() {
    (this.f as FormArray).push(this.createForm());
  }

  // Supprimer un formulaire
  onRemoveForm(index: number) {
    (this.f as FormArray).removeAt(index);
  }

  // vider le formulaire
  onReset_add_formule() {
    this.submitted = false;
    this.init_form();
    this.reactiveForm_invite_user.reset();
  }
  // onSubmit
  onSubmit_invite_user() {
    this.submitted = true;
    console.log(this.reactiveForm_invite_user.value)
    // stop here if form is invalid
    if (this.reactiveForm_invite_user.invalid) {
      return;
    }
    let user=this.reactiveForm_invite_user.value;
    console.log(user);
    this.ivnvite_user(user);
    // this.add_formule(formule)
  }

  ivnvite_user(user:any){//invitation  de l'utiilisteur par mail
    this.loading_invite_user=true;
    this.api.taf_post(
      'utilisateur/invite',user,(reponse: any) => {
        if (reponse.status) {
          console.log(
            'Opération effectuée avec succès . Réponse= ',
            reponse
          );
          this.activeModal.close({
            status: true,
          })
          this.api.Swal_success('L\'invitation a été effectuée avec success');
        } else {
          console.log(
            "L'opération  a échoué. Réponse= ",
            reponse
          );
          this.api.Swal_error("L'invitation n'a pas été effectuéé");
        }
        this.loading_invite_user = false;
      },
      (error: any) => {
        this.loading_invite_user = false;
      }
    );
  }
  get_form_details(){
    this.api.taf_post(
      'invite_user/get_form_details',{},(reponse: any) => {
        if (reponse.status) {
          console.log('Opération effectuée avec succès sur la table entreprise,privilges. Réponse= ',reponse);
          this.form_details=reponse.data;
        } else {
          console.log("L'opération sur la table entreprise,privilges a échoué. Réponse= ",reponse);
        }
        this.loading_invite_user = false;
      },
      (error: any) => {
        this.loading_invite_user = false;
      }
    );
  }


}
