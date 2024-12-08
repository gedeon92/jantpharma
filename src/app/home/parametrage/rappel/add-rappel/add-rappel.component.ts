import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import moment from 'moment';
import { CronService } from '../../../../service/cron/cron.service';

@Component({
  selector: 'app-add-rappel',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-rappel.component.html',
  styleUrl: './add-rappel.component.scss'
})
export class AddRappelComponent {
  reactiveForm_add_rappel !: FormGroup;
  submitted: boolean = false
  loading_add_rappel: boolean = false
  form_details: any = {}
  loading_get_details_add_rappel_form = false
  @Input()
  event: any
  @Input()
  data: any[] = []
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal, private cron: CronService) { }

  ngOnInit(): void {
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_rappel = this.formBuilder.group({
      titre: ["", Validators.required],
      description: [""],
      date_rappel: [moment(this.event?.date || moment().add(1, "m")).format("YYYY-MM-DD HH:mm"), Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_rappel.controls; }
  // validation du formulaire
  async onSubmit_add_rappel() {
    this.submitted = true;
    console.log(this.reactiveForm_add_rappel.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_rappel.invalid) {
      return;
    }
    var rappel = this.reactiveForm_add_rappel.value
    rappel.id_entreprise = this.api.current_entreprise.id_entreprise
    rappel.id_utilisateur = this.api.current_entreprise.id_utilisateur
    rappel.token = await this.api.get_token()
    rappel.type_rappel = "socketio"
    rappel.roomid = "1"
    rappel.hote = "pharma.jant.tech"
    // let rappel = { "id_reminder": 2, "execution_time": "2024-12-08 17:06:00", "description": "Test task" }
    console.log("rappel = ", rappel);

    this.add_rappel(rappel)
  }
  // vider le formulaire
  onReset_add_rappel() {
    this.submitted = false;
    this.reactiveForm_add_rappel.reset();
  }
  add_rappel(rappel: any) {
    this.loading_add_rappel = true;
    this.cron.taf_post("add", rappel, (reponse: any) => {
      this.loading_add_rappel = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table rappel. Réponse= ", reponse);
        this.onReset_add_rappel()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({
          status: true,
          data: reponse.data
        })
      } else {
        console.log("L'opération sur la table rappel a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_rappel = false;
    })
  }
  openModal_edit_rappel(one_rappel: any) {

  }
}
