import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../service/api/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  reactiveForm_login !: FormGroup;
  submitted: boolean = false
  loading_login: boolean = false
  form_details: any = {}
  loading_get_details_login_form = false;
  showHidePassword: any;
  constructor(private formBuilder: FormBuilder, public api: ApiService, private router: Router) { }

  ngOnInit(): void {
    this.init_form()
  }
  init_form() {
    this.reactiveForm_login = this.formBuilder.group({
      email: ["", Validators.required],
      password: ["", Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_login.controls; }
  // validation du formulaire
  onSubmit_login() {
    this.submitted = true;
    console.log(this.reactiveForm_login.value)
    // stop here if form is invalid
    if (this.reactiveForm_login.invalid) {
      return;
    }
    var log = this.reactiveForm_login.value
    this.login(log)
  }
  // vider le formulaire
  onReset_login() {
    this.submitted = false;
    this.reactiveForm_login.reset();
  }
  login(log: any) {
    this.loading_login = true;
    this.api.taf_post_login("taf_auth/auth.php", log, async (reponse: any) => {
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table log. Réponse= ", reponse);
        await this.api.save_on_local_storage("token", reponse.data)
        this.api.network.token = reponse.data
        await this.api.update_data_from_token()
        // custom redirection
        this.router.navigate(["/home/facturation/vente"]);
      } else {
        console.log("L\'opération sur la table log a échoué. Réponse= ", reponse);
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
  creer_compte() {
    this.router.navigate(["/inscription"])
  }


  showPassword() {
    this.showHidePassword = document.getElementById('password');
    if (this.showHidePassword.type == 'text') {
      this.showHidePassword.type = 'password';
    } else {
      this.showHidePassword.type = 'text';
    }
  }
}
