import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../service/api/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-confirm-invitation',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './confirm-invitation.component.html',
  styleUrl: './confirm-invitation.component.scss'
})
export class ConfirmInvitationComponent {

  reactiveForm_login !: FormGroup;
  submitted: boolean = false
  loading_login: boolean = false
  form_details: any = {}
  loading_get_details_login_form = false;
  showHidePassword: any;
  is_account_existing = false;
  constructor(private formBuilder: FormBuilder, public api: ApiService, private router: Router, private active_route: ActivatedRoute) { }

  ngOnInit(): void {
    this.add_utilisateur_entreprise();
    this.init_form()
    this.setEmailFromUrl();
    this.disable_some_form_control();
  }
  init_form() {

    this.reactiveForm_login = this.formBuilder.group({
      nom: ["", Validators.required],
      prenom: ["", Validators.required],
      civilite: ["", Validators.required],
      adresse: [""],
      telephone: [""],
      id_entreprise: ["", Validators.required],
      id_privilege: ["15", Validators.required],//privilege par défaut
      email: ["", Validators.required],
      password: ["", Validators.required]
    });


  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_login.controls; }
  // validation du formulaire
  onSubmit_login() {
    this.submitted = true;
    console.log(this.reactiveForm_login.value);
    // stop here if form is invalid
    if (this.reactiveForm_login.invalid) {
      return;
    }
    this.reactiveForm_login.get('email')?.enable();
    var user = this.reactiveForm_login.value
    this.login(user)
  }
  // vider le formulaire
  onReset_login() {
    this.submitted = false;
    this.reactiveForm_login.reset();
  }
  login(user: any) {
    this.loading_login = true;
    this.api.taf_post_login("utilisateur/inscription", user, (reponse: any) => {
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table utilisateur. Réponse= ", reponse);
        this.router.navigate(["public/login"]);
        this.api.Swal_success("Inscription faite avec succès, veuillez vous connecter");
      } else {
        console.log("L\'opération sur la table utilisateur a échoué. Réponse= ", reponse);
        if (reponse.erreur) {
          this.api.Swal_error(reponse.erreur)
        } else {
          this.api.Swal_error("Informations de connexion incorrectes")
        }
      }
      this.loading_login = false;
    }, (error: any) => {
      this.loading_login = false;
    })
  }
  // creer_compte() {
  //   this.router.navigate(["/inscription"])
  // }


  showPassword() {
    this.showHidePassword = document.getElementById('passwordInput');
    if (this.showHidePassword.type == 'text') {
      this.showHidePassword.type = 'password';
    } else {
      this.showHidePassword.type = 'text';
    }
  }

  //preremplir le champs email s'il provient de son boite mail
  setEmailFromUrl() {
    this.active_route.queryParams.subscribe(params => {
      const emailFromUrl = params['email'];
      const id_entrepriseFromUrl = params['id_entreprise'];
      const id_privilegeFromUrl = params['id_privilege'];
      console.log("email,passsword", emailFromUrl, id_entrepriseFromUrl)
      if (emailFromUrl && id_entrepriseFromUrl) {
        this.reactiveForm_login.patchValue({
          email: emailFromUrl,
          id_entreprise: id_entrepriseFromUrl,
          id_privilege: id_privilegeFromUrl
        });
      }
    });
  }

  disable_some_form_control() {
    this.reactiveForm_login.get('email')?.disable();
  }


  add_utilisateur_entreprise() { //création d'une instance utilisateur_entreprise pour donner un nouveau privilege dans une entreprise à l'employé
    let donnee: any;
    this.active_route.queryParams.subscribe(params => {
      this.is_account_existing = params['existe'];
      const id_entrepriseFromUrl = params['id_entreprise'];
      const id_privilegeFromUrl = params['id_privilege'];
      const id_utilisateurFromUrl = params['id_utilisateur'];
      if (this.is_account_existing) {
        donnee = {
          id_entreprise: id_entrepriseFromUrl,
          id_privilege: id_privilegeFromUrl,
          id_utilisateur: id_utilisateurFromUrl
        }

      }
    });
    if (this.is_account_existing) {
      this.loading_login = true;
      this.api.taf_post_login("utilisateur_entreprise/add", donnee, (reponse: any) => {
        if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table utilisateur. Réponse= ", reponse);
          this.router.navigate(["public/login"]);
          this.api.Swal_success("Validation faite avec succès, Veuillez vous connecter");
          console.log(donnee);
        } else {
          console.log("L\'opération sur la table utilisateur a échoué. Réponse= ", reponse);
          if (reponse.erreur) {
            this.api.Swal_error(reponse.erreur)
          } else {
            this.api.Swal_error("Informations de connexion incorrectes")
          }
        }
        this.loading_login = false;
      }, (error: any) => {
        this.loading_login = false;
      })
    }
  }
}
