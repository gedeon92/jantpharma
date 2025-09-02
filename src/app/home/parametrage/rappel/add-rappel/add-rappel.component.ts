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
    const dateRappel = moment(this.reactiveForm_add_rappel.value.date_rappel);
    
    const rappel = {
      titre: this.reactiveForm_add_rappel.value.titre,
      description: this.reactiveForm_add_rappel.value.description || '',
      execution_time: dateRappel.format('YYYY-MM-DD HH:mm:00'),
      token: await this.api.get_token(),
      type_rappel: 'socketio',
      roomid: '1',
      hote: 'pharma.jant.tech',
      appid: 'pharma_app'
    };

    console.log('[ADD_RAPPEL] Données à envoyer:', rappel);
    this.add_rappel(rappel)
  }
  // vider le formulaire
  onReset_add_rappel() {
    this.submitted = false;
    this.reactiveForm_add_rappel.reset();
  }
  add_rappel(rappel: any) {
    this.loading_add_rappel = true;
    this.cron.taf_post("reminder/add", rappel, (reponse: any) => {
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
