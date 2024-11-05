import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid'
import frLocale from '@fullcalendar/core/locales/fr';
import interactionPlugin from '@fullcalendar/interaction';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../service/api/api.service';
import moment from 'moment';
import { NgClass } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-dashbaord',
  templateUrl: './dashbaord.component.html',
  styleUrl: './dashbaord.component.scss'
})
export class DashbaordComponent {
  calendarOptions: any = {
    locales: [frLocale],
    initialView: 'dayGridMonth',
    plugins: [timeGridPlugin, dayGridPlugin, interactionPlugin],
    locale: 'fr',
    events: [],
    editable: false,
    eventOverlap: false,
    selectOverlap: false,
    firstDay: 1,
    allDaySlot: false,
    showNonCurrentDates: false, // Cache les jours en dehors du mois courant
    slotMinTime: '00:00:00',
    slotMaxTime: '23:59:00',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridDay,timeGridWeek,dayGridMonth,dayGridYear'
    },
    eventContent: this.eventContent.bind(this),
    dateClick: this.onDateClick.bind(this),
    datesSet: this.handleDatesSet.bind(this), // Utilisation de bind pour conserver le contexte

  };

  loading_get_pointage = false
  les_pointages: any[] = [];
  list: any[] = [];
  les_utilisateurs: any[] = [];
  selected_pointage: any = undefined
  filter: any = {
    text: "",
    date_debut: undefined,
    date_fin: undefined,
  }
  presence_number = 0;
  hour_presence_count = 0;
  p: number = 1;
  @ViewChild('closseInviteUserModal') closseInviteUserModal!: ElementRef;
  // this.closseInviteUserModal.nativeElement.click();

  constructor(public api: ApiService, private modalService: NgbModal, private formBuilder: FormBuilder,) {

  }
  ngOnInit(): void {
    this.get_pointage();
    // this.get_actual_localisation();
  }

  handleDatesSet(info: any) {
    console.log('Dates Set', info, 'Current View:', info.view.type, 'Start Date:', info.start, 'End Date:', info.end);
    this.filter.date_debut = moment(info.start).format("YYYY-MM-DD")
    this.filter.date_fin = moment(info.end).format("YYYY-MM-DD")
    this.filter_change(info)
    this.adapt_presence_number(info.view.type);//la fonction qui adapte le nombre de jour pointé sur les cartes
  }
  onDateClick(event: any) {
    console.log("onDateClick = ", event)
  }
  onEventClick(event: any) {
    console.log("onEventClick = ", event)
  }
  eventContent(info: any) {
    const eventEl = document.createElement('div');
    eventEl.innerHTML = info.event.title;
    return { domNodes: [eventEl] };
  }
  adapt_presence_number(type: any) {//la fonction qui adapte le nombre de jour pointé sur les cartes
    console.warn("type    ....", type);
    if (type == 'timeGridWeek') {
      this.presence_number = 5;
    } else if (type == 'dayGridMonth') {
      this.presence_number = 20;
    } else if (type == 'timeGridDay') {
      this.presence_number = 1;
    } else if (type == 'dayGridYear') {
      this.presence_number = 240;
    }
  }
  get_pointage() {
    let params: any = { "id_entreprise": this.api.current_entreprise.id_entreprise }
    console.log("id_privilege = ", this.api.token.user_connected.id_privilege)
    // if ([1, 14].find((p: number) => p == +this.api.token.user_connected.id_privilege)) {// admin
    //   params = {}
    // }
    console.log("params= ", params)
    this.loading_get_pointage = true;
    this.api.taf_post("pointage/get_with_utilisateur", params, (reponse: any) => {
      if (reponse.status) {
        this.les_pointages = reponse.data;

        this.filter_change();
        console.log("Opération effectuée avec succés sur la table pointage. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table pointage a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_pointage = false;
    }, (error: any) => {
      this.loading_get_pointage = false;
    })
  }
  build_calendar(data: any, info?: any) {
    let built_events = data.map((one_day: any) => {
      let createdAt = moment(one_day.createdAt);
      let dateDebut = moment(one_day.date_debut, "HH:mm:ss").format("HH:mm");

      let retard = createdAt.diff(moment(`${createdAt.format("YYYY-MM-DD")} ${dateDebut}`, "YYYY-MM-DD HH:mm"), "minutes");

      let res: any = {
        start: createdAt.format("YYYY-MM-DD HH:mm"),
        title: `<span style="color:${retard < 30 ? 'green' : (retard < 60 ? '#ffc107' : 'red')};">${createdAt.format("HH:mm")}</span>` +
          " - U°" + one_day.id_utilisateur + " - " + one_day.prenom.charAt(0).toUpperCase() + "." + one_day.nom.toUpperCase()
      };

      return res;
    });

    this.calendarOptions.events = built_events;
    console.log("built_events= ", built_events);
  }

  openModal_add_pointage() {
    // let options: any = {
    //   centered: true,
    //   scrollable: true,
    //   size: "lg"//'sm' | 'lg' | 'xl' | string
    // }
    // const modalRef = this.modalService.open(AddpointageComponent, { ...options, backdrop: 'static' })
    // modalRef.result.then((result: any) => {
    //   console.log('Modal closed with:', result);
    //   if (result?.status) {
    //     this.get_pointage()
    //   } else {

    //   }
    // })
  }
  openModal_edit_pointage(one_pointage: any) {
    // let options: any = {
    //   centered: true,
    //   scrollable: true,
    //   size: "lg"//'sm' | 'lg' | 'xl' | string
    // }
    // const modalRef = this.modalService.open(EditpointageComponent, { ...options, backdrop: 'static', })
    // modalRef.componentInstance.pointage_to_edit = one_pointage;
    // modalRef.result.then((result: any) => {
    //   console.log('Modal closed with:', result);
    //   if (result?.status) {
    //     this.get_pointage()
    //   } else {

    //   }
    // })
  }

  filter_change(info?: any) {
    console.log("filter= ", this.filter)
    console.log("list= ", this.list)
    this.list = this.les_pointages.filter((one_pointage: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_pointage).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let date_debut = !this.filter.date_debut || moment(one_pointage.createdAt).isSameOrAfter(this.filter.date_debut)
      let date_fin = !this.filter.date_debut || moment(one_pointage.createdAt).isSameOrBefore(this.filter.date_fin)
      return text && date_debut && date_fin
    })
    this.build_calendar(this.list, info)

    this.les_utilisateurs = this.list.reduce((res: any[], actu: any) => {
      let utilisateur_existe_index = res.findIndex((one: any) => one.id_utilisateur == actu.id_utilisateur)
      let createdAt = moment(actu.createdAt);
      let dateDebut = moment(actu.date_debut, "HH:mm:ss");
      let dateFin = moment(actu.date_fin, "HH:mm:ss");

      if (utilisateur_existe_index != -1) {

        res[utilisateur_existe_index].nombre_heure_presence_total += +dateFin.hour() - dateDebut.hour();
        res[utilisateur_existe_index].nombre_heure_presence += +createdAt.diff(moment(`${createdAt.format("YYYY-MM-DD")} ${dateDebut}`, "YYYY-MM-DD HH:mm"), 'hours');
        res[utilisateur_existe_index].les_pointages.push(actu)
      } else {
        if (!actu.nombre_heure_presence_total) {
          actu.nombre_heure_presence_total=0;
          actu.nombre_heure_presence=0;
        }
        actu.nombre_heure_presence_total = +dateFin.hour() - dateDebut.hour();
        actu.nombre_heure_presence = +createdAt.diff(moment(`${createdAt.format("YYYY-MM-DD")} ${dateDebut}`, "YYYY-MM-DD HH:mm"), 'hours');
        actu.les_pointages = [Object.assign({}, actu)]
        res.push(actu)
      }
      return res
    }, [])
      .map((one_utilisateur: any) => {
        one_utilisateur.jour = 20
        one_utilisateur.total_jour = 24
        return one_utilisateur
      })
    console.warn('logggg', this.les_utilisateurs);
  }
  clique(one_utilisateur: any) {
    one_utilisateur.checked = !(one_utilisateur.checked || false)
  }




}
